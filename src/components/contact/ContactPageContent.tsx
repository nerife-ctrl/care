import Link from 'next/link';
import ContactForm from './ContactForm';
import CareiLogo from '@/components/brand/CareiLogo';

const OPENING_HOURS = [
  { day: 'Lundi', hours: '9h00 – 18h00', open: true },
  { day: 'Mardi', hours: '9h00 – 18h00', open: true },
  { day: 'Mercredi', hours: '9h00 – 18h00', open: true },
  { day: 'Jeudi', hours: '9h00 – 18h00', open: true },
  { day: 'Vendredi', hours: '9h00 – 18h00', open: true },
  { day: 'Samedi', hours: '9h00 – 12h00', open: true },
  { day: 'Dimanche', hours: 'Fermé', open: false },
];

export default function ContactPageContent() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Dark Architectural Hero Banner */}
      <section className="bg-[#0B1120] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase text-orange-300">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span>CONTACT &amp; DEVIS • NICE, FRANCE</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4">
            Contactez-nous
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            <strong className="text-white">CAREI CONTAINERS</strong> est spécialisé depuis 2021 dans la
            vente et la location de conteneurs maritimes, offshores, réfrigérés, isolés, bungalows
            modulaires, tiny homes ainsi que de remorques et vans chevaux. Notre équipe basée à Nice
            accompagne professionnels et particuliers partout en France et en Europe.
          </p>
        </div>
      </section>

      {/* Main 2-Column Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Coordinates, Opening Hours, RGPD */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Coordinates Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <CareiLogo variant="dark" compact />
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 tabular-nums">
                  SIRET : 850 696 691 00029
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Adresse</p>
                    <p className="text-sm font-semibold text-[#0B1120] mt-0.5">
                      20 Rue Lamartine, 06000 Nice, France
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Téléphone direct</p>
                    <a
                      href="tel:+33754014068"
                      className="font-display text-xl sm:text-2xl font-extrabold text-[#EA580C] hover:text-[#C2410C] transition mt-0.5 inline-block tabular-nums"
                    >
                      +33 7 54 01 40 68
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">E-mail commercial</p>
                    <a
                      href="mailto:contact@careicontainers.com"
                      className="text-sm font-bold text-[#0B1120] hover:text-[#EA580C] transition mt-0.5 inline-block break-all"
                    >
                      contact@careicontainers.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
              <h2 className="font-display text-lg font-extrabold text-[#0B1120] mb-4">
                Heures d&apos;ouverture
              </h2>
              <dl className="divide-y divide-slate-100 text-xs sm:text-sm">
                {OPENING_HOURS.map((row) => (
                  <div key={row.day} className="py-2 flex items-center justify-between gap-4">
                    <dt className="font-semibold text-slate-600">{row.day}</dt>
                    <dd
                      className={`font-bold tabular-nums ${
                        row.open ? 'text-[#0B1120]' : 'text-slate-400'
                      }`}
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* RGPD Protection Summary */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 text-xs text-slate-600 leading-relaxed space-y-2">
              <h3 className="text-sm font-bold text-[#0B1120]">
                Protection de vos données (RGPD)
              </h3>
              <p>
                Les informations saisies sont exclusivement utilisées par{' '}
                <strong className="text-[#0B1120]">CAREI CONTAINERS</strong> pour traiter votre
                demande de devis ou d&apos;information. Conformément au RGPD, vous disposez d&apos;un
                droit d&apos;accès, de rectification et de suppression en écrivant à{' '}
                <a href="mailto:contact@careicontainers.com" className="text-[#EA580C] font-semibold hover:underline">
                  contact@careicontainers.com
                </a>
                .
              </p>
              <Link
                href="/politique-de-confidentialite"
                className="inline-block font-bold text-[#0B1120] hover:text-[#EA580C] transition"
              >
                Consulter la politique de confidentialité &rarr;
              </Link>
            </div>
          </div>

          {/* Right Column: Elevated Form Card + CAREI Note */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="mb-6 pb-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1120]">
                    Envoyez-nous votre demande
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Réponse personnalisée sous 24h ouvrées avec chiffrage livraison camion-grue.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 text-xs font-bold">
                  Devis gratuit
                </span>
              </div>

              <ContactForm />
            </div>

            <div className="rounded-2xl bg-slate-100 border border-slate-200/80 p-5 sm:p-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
              N&apos;hésitez pas à nous contacter pour obtenir des précisions techniques sur nos
              conteneurs maritimes, isolés, frigorifiques, offshores, nos bungalows modulaires, tiny
              homes et nos remorques &amp; vans chevaux, ainsi que sur nos options de financement et
              d&apos;aménagement sur mesure. Merci de faire confiance à{' '}
              <strong className="text-[#0B1120]">CAREI CONTAINERS</strong>.
            </div>
          </div>
        </div>

        {/* Bottom 4-Pillar Info Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">Siège social</p>
            <p className="font-display text-base font-extrabold text-[#0B1120] mt-1">
              20 Rue Lamartine, 06000 Nice
            </p>
            <p className="text-xs text-slate-500 mt-1">France • Livraison Europe</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">Téléphone</p>
            <a href="tel:+33754014068" className="font-display text-base font-extrabold text-[#0B1120] hover:text-[#EA580C] transition mt-1 block tabular-nums">
              +33 7 54 01 40 68
            </a>
            <p className="text-xs text-slate-500 mt-1">Lun–Ven 9h–18h • Sam 9h–12h</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">E-mail</p>
            <a href="mailto:contact@careicontainers.com" className="font-display text-base font-extrabold text-[#0B1120] hover:text-[#EA580C] transition mt-1 block break-all">
              contact@careicontainers.com
            </a>
            <p className="text-xs text-slate-500 mt-1">Réponse sous 24h ouvrées</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">Identification</p>
            <p className="font-display text-base font-extrabold text-[#0B1120] mt-1 tabular-nums">
              SIRET 850 696 691 00029
            </p>
            <p className="text-xs text-slate-500 mt-1">CAREI CONTAINERS • Depuis 2021</p>
          </div>
        </div>
      </main>
    </div>
  );
}
