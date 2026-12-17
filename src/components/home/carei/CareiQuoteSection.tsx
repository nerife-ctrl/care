'use client';

import React, { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { submitContactMessage } from '@/actions/contact';

interface CareiQuoteSectionProps {
  prefilledSubject?: string;
  prefilledDetails?: string;
  standalone?: boolean;
}

const CUSTOM_OPTIONS = [
  'Isolation thermique & doublage bois',
  'Pack électrique complet 230V / LED',
  'Découpes baies vitrées & portes',
  'Peinture extérieure RAL sur mesure',
  'Livraison camion-grue partout en France',
];

export default function CareiQuoteSection({
  prefilledSubject = '',
  prefilledDetails = '',
  standalone = false,
}: CareiQuoteSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState(prefilledDetails);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (prefilledSubject) setSubject(prefilledSubject);
  }, [prefilledSubject]);

  useEffect(() => {
    if (prefilledDetails) setMessage(prefilledDetails);
  }, [prefilledDetails]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPending) return;
    setFeedback(null);

    const formData = new FormData();
    formData.set('name', name);
    formData.set('email', email);
    formData.set('phone', phone);
    formData.set('subject', subject || 'Demande de devis CAREI CONTAINERS');
    formData.set(
      'message',
      postalCode ? `Code postal / Ville de livraison : ${postalCode}\n\n${message}` : message
    );

    startTransition(async () => {
      const res = await submitContactMessage(formData);
      if (res?.error) {
        setFeedback({ type: 'error', text: res.error });
      } else {
        setFeedback({
          type: 'success',
          text:
            res?.message ||
            'Votre demande de devis a bien été envoyée ! Un conseiller CAREI vous contactera sous 24h.',
        });
        setName('');
        setEmail('');
        setPhone('');
        setPostalCode('');
        setMessage('');
      }
    });
  };

  return (
    <section
      id="devis-express"
      className={`${
        standalone ? 'py-12 sm:py-16 lg:py-20' : 'py-16 sm:py-20'
      } bg-slate-900 text-white relative overflow-hidden scroll-mt-24`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Advisor Info & Custom Conversions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              {standalone && (
                <nav aria-label="Fil d'Ariane" className="mb-4 flex items-center gap-2 text-xs text-slate-400">
                  <Link href="/" className="hover:text-white transition">
                    Accueil
                  </Link>
                  <span>/</span>
                  <span className="text-orange-300 font-semibold">Demander un devis</span>
                </nav>
              )}
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#FB923C]">
                Devis express sous 24h
              </span>
              {standalone ? (
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
                  Un projet spécifique ou une livraison à chiffrer ?
                </h1>
              ) : (
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
                  Un projet spécifique ou une livraison à chiffrer ?
                </h2>
              )}
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                Indiquez le modèle souhaité et votre commune de livraison : notre équipe basée à
                Nice vous adresse un devis complet incluant le transport par camion-grue.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                Aménagements sur mesure en atelier
              </p>
              <ul className="space-y-2">
                {CUSTOM_OPTIONS.map((opt) => (
                  <li key={opt} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                    <svg className="w-4 h-4 text-[#EA580C] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2 text-sm">
              <a
                href="tel:+33754014068"
                className="inline-flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 hover:border-orange-500/60 transition"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EA580C] text-white shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <div>
                  <span className="text-[11px] text-slate-400 block">Ligne directe conseiller</span>
                  <span className="font-bold text-white">+33 7 54 01 40 68</span>
                </div>
              </a>

              <a
                href="mailto:contact@careicontainers.com"
                className="inline-flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 hover:border-orange-500/60 transition"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-orange-400 shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <div>
                  <span className="text-[11px] text-slate-400 block">E-mail commercial</span>
                  <span className="font-bold text-white">contact@careicontainers.com</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white text-slate-900 p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <h3 className="font-display text-xl font-extrabold text-[#0B1120]">
                  Recevoir un devis personnalisé
                </h3>
                <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-bold">
                  Sans engagement
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nom / Société *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jean Dupont / SAS Dupont"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Adresse e-mail *
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@entreprise.fr"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Téléphone
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="06 12 34 56 78"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
                  />
                </div>
                <div>
                  <label htmlFor="quote-postal" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Code postal / Ville de livraison
                  </label>
                  <input
                    id="quote-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="06000 Nice"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-subject" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Produit ou format souhaité
                </label>
                <input
                  id="quote-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ex: Conteneur 20 pieds One Trip Isolé, Van Cheval Liberté..."
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-[#EA580C] focus:outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="quote-message" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Précisions sur votre besoin *
                </label>
                <textarea
                  id="quote-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Quantité, état (neuf, 1er voyage, occasion), besoin de déchargement camion-grue ou d'aménagement..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-[#EA580C] focus:outline-none transition resize-y"
                />
              </div>

              {feedback && (
                <div
                  className={`rounded-xl p-3.5 text-xs sm:text-sm font-medium ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                      : 'bg-red-50 border border-red-200 text-red-900'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white font-bold text-sm py-3.5 px-6 shadow-md shadow-orange-600/20 transition flex items-center justify-center gap-2"
              >
                <span>{isPending ? 'Envoi en cours...' : 'Envoyer ma demande de devis'}</span>
                {!isPending && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
