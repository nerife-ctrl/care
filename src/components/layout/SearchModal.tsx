'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { searchProducts } from '@/actions/public';
import Price from '@/components/Price';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  placeholder?: string;
}

const QUICK_SUGGESTIONS = [
  'Conteneur 20 pieds',
  'High Cube',
  'Conteneur frigorifique',
  'Bungalow',
  'Remorque Debon',
  'Van Cheval Liberté',
];

const QUICK_CATEGORIES = [
  { label: 'Conteneurs Maritimes', href: '/shop?category=conteneur-maritime' },
  { label: 'Bungalows & Modulaires', href: '/shop?category=bungalow' },
  { label: 'Remorques & Vans', href: '/shop?category=remorque-cheval' },
];

export default function SearchModal({
  isOpen,
  onClose,
  placeholder = "Rechercher un conteneur 20', bungalow, remorque...",
}: SearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Lock body scroll & focus input on open; support Escape key
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Debounced AJAX search
  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();

    if (trimmed.length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    let cancelled = false;
    setIsSearching(true);

    const timer = setTimeout(async () => {
      try {
        const data = await searchProducts(trimmed, 'all', 8);
        if (!cancelled) {
          setResults(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error('SearchModal AJAX error:', err);
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setIsSearching(false);
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, isOpen]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim();
  const hasMinQuery = trimmedQuery.length >= 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Recherche dans le catalogue"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 sm:px-5 h-16 border-b border-slate-200 bg-white"
        >
          {isSearching ? (
            <div className="w-5 h-5 border-2 border-[#EA580C] border-t-transparent rounded-full animate-spin shrink-0" />
          ) : (
            <svg
              className="w-5 h-5 text-slate-400 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          )}

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 h-full bg-transparent text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Effacer la recherche"
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-2 py-1 rounded-md hover:bg-slate-100 transition cursor-pointer"
            >
              Effacer
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre de recherche"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </form>

        {/* Body */}
        {!hasMinQuery ? (
          <div className="p-5 sm:p-6 space-y-6 bg-slate-50/50">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Recherches fréquentes
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      inputRef.current?.focus();
                    }}
                    className="px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#EA580C] hover:text-[#EA580C] text-xs font-semibold text-slate-700 transition cursor-pointer shadow-2xs"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Accès direct aux gammes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {QUICK_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={onClose}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#EA580C] hover:bg-orange-50/40 text-xs font-bold text-slate-800 transition"
                  >
                    <span>{cat.label}</span>
                    <span className="text-[#EA580C]">&rarr;</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : isSearching && results.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Recherche de produits pour &laquo;&nbsp;{trimmedQuery}&nbsp;&raquo;...
          </div>
        ) : results.length > 0 ? (
          <ul className="max-h-[55vh] overflow-y-auto divide-y divide-slate-100">
            {results.map((product) => {
              const firstImg =
                Array.isArray(product.images) && product.images.length > 0
                  ? typeof product.images[0] === 'string'
                    ? product.images[0]
                    : product.images[0]?.url
                  : '';

              return (
                <li key={product.id}>
                  <Link
                    href={`/produkt/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition group"
                  >
                    <div className="w-14 h-14 shrink-0 bg-slate-100 rounded-lg overflow-hidden border border-slate-200/80 flex items-center justify-center">
                      {firstImg ? (
                        <Image
                          src={firstImg}
                          alt={product.title}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <svg
                          className="w-6 h-6 text-slate-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-[#EA580C] transition truncate">
                        {product.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        {product.price > 0 ? (
                          <Price
                            amount={product.price}
                            showTax={false}
                            className="text-[#EA580C] font-bold text-sm"
                          />
                        ) : (
                          <span className="text-xs font-bold text-slate-600">Sur devis</span>
                        )}
                      </div>
                    </div>

                    <span className="text-xs font-semibold text-slate-400 group-hover:text-[#EA580C] transition shrink-0">
                      Voir &rarr;
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-800">
              Aucun produit trouvé pour &laquo;&nbsp;{trimmedQuery}&nbsp;&raquo;.
            </p>
            <p className="text-xs text-slate-500">
              Explorez tout notre catalogue ou demandez-nous une recherche personnalisée sur parc.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <Link
                href="/shop"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 text-xs font-bold text-slate-800 transition"
              >
                Voir tout le catalogue
              </Link>
              <Link
                href={`/demander-un-devis?subject=${encodeURIComponent(`Recherche : ${trimmedQuery}`)}`}
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition"
              >
                Demander un devis
              </Link>
            </div>
          </div>
        )}

        {/* Footer Bar */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div>
            {trimmedQuery ? (
              <Link
                href={`/search?q=${encodeURIComponent(trimmedQuery)}`}
                onClick={onClose}
                className="font-bold text-[#EA580C] hover:underline"
              >
                Voir tous les résultats pour &laquo;&nbsp;{trimmedQuery}&nbsp;&raquo; &rarr;
              </Link>
            ) : (
              <span>Tapez au moins 2 caractères pour rechercher en direct</span>
            )}
          </div>
          <span className="hidden sm:inline font-medium text-slate-400">Échap pour fermer</span>
        </div>
      </div>
    </div>
  );
}
