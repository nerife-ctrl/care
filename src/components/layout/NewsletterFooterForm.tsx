'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { submitNewsletter } from '@/actions/contact';
import toast from 'react-hot-toast';
import { localizePath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';

interface Props {
  placeholder?: string;
}

export default function NewsletterFooterForm({ placeholder }: Props) {
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [alreadySubscribedMsg, setAlreadySubscribedMsg] = useState('');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isPending) return;
    setError('');
    setAlreadySubscribedMsg('');

    const formData = new FormData();
    formData.set('email', email);

    startTransition(async () => {
      const res: any = await submitNewsletter(formData);
      if (res.alreadySubscribed) {
        setAlreadySubscribedMsg(res.error);
        toast(res.error, { icon: '📬', duration: 7000 });
      } else if (res.error) {
        setError(res.error);
      } else {
        router.push(localizePath('/thank-you', locale));
      }
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder || dict.footer.newsletterPlaceholder}
          required
          disabled={isPending}
          className="flex-grow min-w-0 px-3.5 py-2.5 rounded-md bg-white border border-gray-200 text-gray-900 text-xs sm:text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:border-neutral-900 disabled:opacity-60 transition"
        />
        <button
          type="submit"
          disabled={isPending}
          className="bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-md transition whitespace-nowrap disabled:opacity-60 cursor-pointer shrink-0 shadow-sm"
        >
          {isPending ? '...' : dict.footer.newsletterSubmit}
        </button>
      </form>
      {alreadySubscribedMsg && (
        <div className="mt-2.5 p-3 rounded-md bg-amber-950/60 border border-amber-700/60 text-amber-100 text-xs leading-relaxed flex items-start gap-2">
          <span className="shrink-0 text-sm leading-none mt-0.5">📬</span>
          <p>{alreadySubscribedMsg}</p>
        </div>
      )}
      {error && (
        <p className="text-red-400 text-xs mt-2">{error}</p>
      )}
    </div>
  );
}
