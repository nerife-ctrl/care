'use client';

import { useState } from 'react';
import Link from 'next/link';
import { submitContactMessage } from '@/actions/contact';

const PROJECT_SUBJECTS = [
  'Devis conteneur maritime / isolé / frigo',
  'Bungalow modulaire / Tiny Home',
  'Remorque / Van chevaux (Cheval Liberté, Debon, Böckmann)',
  'Livraison & déchargement camion-grue',
  'Financement & paiement pro',
  'Garantie & service après-vente',
  'Autre demande',
];

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('loading');
    setFeedback('');

    const formData = new FormData(form);
    const res = await submitContactMessage(formData);

    if (res.error) {
      setStatus('error');
      setFeedback(res.error);
    } else if (res.success) {
      setStatus('success');
      setFeedback(
        res.message ||
          'Votre message a bien été envoyé ! Un conseiller CAREI CONTAINERS vous répondra sous 24h.'
      );
      form.reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      {status === 'success' && (
        <div className="bg-emerald-50 text-emerald-900 p-4 rounded-xl border border-emerald-200 text-sm flex items-start gap-3">
          <svg className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
          </svg>
          <div>
            <p className="font-bold">Merci pour votre message !</p>
            <p className="text-emerald-800 mt-0.5 text-xs sm:text-sm">{feedback}</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="bg-red-50 text-red-900 p-4 rounded-xl border border-red-200 text-sm flex items-start gap-3">
          <svg className="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          <p className="text-xs sm:text-sm">{feedback}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 mb-1.5">
            Nom complet <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Jean Dupont"
            className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#EA580C] transition"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 mb-1.5">
            E-mail <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="vous@exemple.fr"
            className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#EA580C] transition"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
            Téléphone
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+33 6 12 34 56 78"
            className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#EA580C] transition"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-700 mb-1.5">
          Objet / Type de projet <span className="text-[#EA580C]">*</span>
        </label>
        <select
          id="contact-subject"
          name="subject"
          required
          defaultValue={PROJECT_SUBJECTS[0]}
          className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#EA580C] transition"
        >
          {PROJECT_SUBJECTS.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 mb-1.5">
          Message <span className="text-[#EA580C]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Précisez le modèle ou les dimensions souhaitées (8', 10', 20', 40'), votre commune de livraison et tout besoin d'aménagement..."
          className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#EA580C] transition resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <label className="inline-flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer select-none">
          <input
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#EA580C] focus:ring-[#EA580C]"
          />
          <span>
            J&apos;accepte la{' '}
            <Link
              href="/politique-de-confidentialite"
              className="text-[#EA580C] font-semibold hover:underline"
            >
              politique de confidentialité
            </Link>{' '}
            et le traitement de ma demande.
          </span>
        </label>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center gap-2 bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs sm:text-sm py-3 px-7 rounded-xl shadow-sm shadow-orange-600/20 transition disabled:opacity-60 cursor-pointer shrink-0"
        >
          <span>{status === 'loading' ? 'Envoi en cours...' : 'Envoyer ma demande'}</span>
          {status !== 'loading' && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}
