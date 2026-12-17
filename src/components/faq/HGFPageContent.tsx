'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { safeJsonLd } from '@/lib/security';

type FaqTopic =
  | 'gammes'
  | 'modulaires'
  | 'dimensions'
  | 'livraison'
  | 'garanties';

interface FaqEntry {
  id: string;
  topic: FaqTopic;
  topicLabel: string;
  question: string;
  plainAnswer: string;
  answer: React.ReactNode;
}

const FAQ_TOPICS: Array<{ id: 'all' | FaqTopic; label: string }> = [
  { id: 'all', label: 'Toutes' },
  { id: 'gammes', label: 'Conteneurs & Gammes' },
  { id: 'modulaires', label: 'Bungalows & Tiny Homes' },
  { id: 'dimensions', label: "Dimensions (8' à 40')" },
  { id: 'livraison', label: 'Livraison & Paiement' },
  { id: 'garanties', label: 'Garanties & SAV' },
];

const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'one-trip',
    topic: 'gammes',
    topicLabel: 'Conteneurs & Gammes',
    question: "Qu'est-ce qu'un conteneur One Trip ?",
    plainAnswer:
      "Un conteneur One Trip (ou 1er voyage) est un conteneur neuf qui n'a effectué qu'un seul trajet maritime international depuis son usine de fabrication. Il est en état quasi neuf, sans corrosion ni déformation, et offre un tarif plus avantageux qu'une unité livrée à vide.",
    answer: (
      <p>
        Un <strong className="font-semibold text-[#0B1120]">conteneur One Trip</strong> (ou 1er voyage)
        est un conteneur qui n&apos;a effectué qu&apos;un seul transport maritime international depuis
        son site de fabrication. Il est pratiquement neuf, parfaitement étanche, avec très peu ou pas
        de traces d&apos;usure, tout en étant plus économique qu&apos;un conteneur neuf importé à vide.
      </p>
    ),
  },
  {
    id: 'types-produits',
    topic: 'gammes',
    topicLabel: 'Conteneurs & Gammes',
    question: 'Quels types de produits vendez-vous ?',
    plainAnswer:
      'CAREI CONTAINERS commercialise des conteneurs maritimes (neufs, 1er voyage et occasion), conteneurs isolés, frigorifiques (reefers), offshores DNV, bungalows modulaires, tiny homes, ainsi que des remorques fourgons, bennes et vans chevaux (Cheval Liberté, Debon, Böckmann) et accessoires de sécurité.',
    answer: (
      <p>
        <strong className="font-semibold text-[#0B1120]">CAREI CONTAINERS</strong> propose une gamme
        complète : conteneurs maritimes Dry (neufs, One Trip et occasion), conteneurs isolés,
        conteneurs frigorifiques (reefers), conteneurs offshores certifiés DNV, bungalows
        modulaires, tiny homes, ainsi que des remorques fourgons, bennes et vans chevaux (Cheval
        Liberté, Debon, Böckmann) et cadenas haute sécurité.
      </p>
    ),
  },
  {
    id: 'avantages-neuf',
    topic: 'gammes',
    topicLabel: 'Conteneurs & Gammes',
    question: "Quels sont les avantages d'acheter un conteneur neuf ?",
    plainAnswer:
      "Un conteneur neuf ou 1er voyage offre une durée de vie maximale (plus de 25 ans), une peinture anticorrosion intacte, des joints de portes neufs, un plancher sain et un boîtier lock-box anti-effraction idéal pour le stockage durable ou l'aménagement.",
    answer: (
      <p>
        Un conteneur neuf ou 1er voyage garantit une longévité supérieure à 25 ans, des joints
        d&apos;étanchéité intacts, un plancher marin sans usure et une peinture anticorrosion
        impeccable. Il est particulièrement recommandé pour les projets visibles au public, le
        stockage de biens sensibles ou les transformations en atelier et bureau.
      </p>
    ),
  },
  {
    id: 'conteneurs-occasion',
    topic: 'gammes',
    topicLabel: 'Conteneurs & Gammes',
    question: "Est-ce que vous vendez des conteneurs d'occasion ?",
    plainAnswer:
      "Oui. Tous nos conteneurs d'occasion sont inspectés en dépôt avant départ : structure acier Corten contrôlée, plancher vérifié, portes fonctionnelles et étanchéité eau/air garantie.",
    answer: (
      <p>
        Oui. Nous proposons un large stock de conteneurs d&apos;occasion contrôlés (Wind &amp; Water
        Tight et certifiés CSC). Chaque unité est vérifiée sur l&apos;étanchéité à l&apos;eau et à
        la lumière, la solidité du plancher et la fermeture des crémones avant expédition.
      </p>
    ),
  },
  {
    id: 'conteneur-refrigere',
    topic: 'gammes',
    topicLabel: 'Conteneurs & Gammes',
    question: "Qu'est-ce qu'un conteneur réfrigéré ?",
    plainAnswer:
      "Un conteneur réfrigéré (Reefer) est équipé d'un groupe froid autonome Carrier ou Thermo King permettant de maintenir une température de -25 °C à +25 °C, avec parois inox alimentaires et contrôle PTI.",
    answer: (
      <p>
        Un <strong className="font-semibold text-[#0B1120]">conteneur frigorifique (Reefer)</strong> est
        une chambre froide mobile autonome équipée d&apos;un groupe froid (Carrier, Thermo King ou
        Daikin) réglable de <strong className="font-semibold text-[#0B1120]">-25 °C à +25 °C</strong>.
        Ses parois en inox alimentaire et son plancher en T aluminium répondent aux exigences
        agroalimentaires, événementielles et pharmaceutiques.
      </p>
    ),
  },
  {
    id: 'stockage-temporaire',
    topic: 'gammes',
    topicLabel: 'Conteneurs & Gammes',
    question: 'Proposez-vous des solutions de stockage temporaires ?',
    plainAnswer:
      "Oui, nous proposons l'achat comme la location de conteneurs maritimes, isolés ou frigorifiques pour vos chantiers, pics d'activité saisonniers, travaux ou déménagements.",
    answer: (
      <p>
        Oui. Nous proposons des solutions flexibles à la vente et à la location pour répondre aux
        besoins de stockage temporaire sur chantier, lors de rénovations, d&apos;événements ou de
        surcroîts d&apos;activité logistique. Contactez-nous pour un devis adapté à votre durée.
      </p>
    ),
  },
  {
    id: 'personnalisation',
    topic: 'modulaires',
    topicLabel: 'Bungalows & Tiny Homes',
    question: 'Puis-je personnaliser mon conteneur ?',
    plainAnswer:
      "Oui, nous proposons des conteneurs modulaires et des aménagements en atelier sur mesure : isolation thermique, doublage bois, pack électrique 230V/LED, découpes portes et baies vitrées, peinture RAL.",
    answer: (
      <p>
        Oui, nous proposons des <strong className="font-semibold text-[#0B1120]">conteneurs modulaires</strong>{' '}
        et aménagements en atelier personnalisés selon votre cahier des charges : isolation
        thermique, doublage bois, installation électrique 230V et éclairage LED, pose de portes,
        baies vitrées ou peinture RAL extérieure au choix.
      </p>
    ),
  },
  {
    id: 'types-mobile-tiny-homes',
    topic: 'modulaires',
    topicLabel: 'Bungalows & Tiny Homes',
    question: 'Quels types de Mobile Homes et Tiny Homes proposez-vous ?',
    plainAnswer:
      'Nous proposons des bungalows modulaires, bureaux de chantier, bases vie, studios de jardin et tiny homes sur base conteneur isolée avec menuiseries double vitrage et équipements prêts à raccorder.',
    answer: (
      <p>
        Nous proposons des bungalows de chantier, bureaux modulaires, vestiaires, studios
        indépendants et Tiny Homes conçus sur structures acier isolées, avec menuiseries double
        vitrage, tableau électrique, convecteurs et finitions extérieures acier ou bardage bois.
      </p>
    ),
  },
  {
    id: 'tiny-homes-permanent',
    topic: 'modulaires',
    topicLabel: 'Bungalows & Tiny Homes',
    question: 'Les Tiny Homes sont-ils adaptés pour une utilisation permanente ?',
    plainAnswer:
      "Oui, nos modèles isolés toutes saisons avec isolation renforcée, double vitrage et raccordements eau/électricité sont conçus pour un usage régulier ou permanent toute l'année.",
    answer: (
      <p>
        Oui. Nos bungalows habitables et Tiny Homes bénéficient d&apos;une isolation thermique et
        phonique adaptée aux quatre saisons, de menuiseries double vitrage et de raccordements
        standards (eau, évacuation, électricité) permettant une occupation confortable à l&apos;année.
      </p>
    ),
  },
  {
    id: 'installation-mobile-tiny',
    topic: 'modulaires',
    topicLabel: 'Bungalows & Tiny Homes',
    question: "Proposez-vous des services d'installation pour les mobile homes et tiny homes ?",
    plainAnswer:
      "Oui, nous assurons le transport et le déchargement par camion-grue directement sur vos plots ou dalle préparés, avec mise à niveau et conseils techniques avant livraison.",
    answer: (
      <p>
        Oui. Nous organisons le transport spécialisé et le déchargement par camion-grue ou
        chariot élévateur lourd directement sur vos plots béton ou votre dalle. Nos conseillers
        valident avec vous l&apos;accessibilité du terrain avant l&apos;expédition.
      </p>
    ),
  },
  {
    id: 'usage-non-commercial',
    topic: 'modulaires',
    topicLabel: 'Bungalows & Tiny Homes',
    question: 'Puis-je acheter un conteneur pour un usage non commercial ?',
    plainAnswer:
      'Bien sûr. Nos conteneurs, bungalows et remorques sont accessibles aux particuliers (stockage jardin, garage moto/auto, atelier personnel, studio) comme aux professionnels.',
    answer: (
      <p>
        Tout à fait. <strong className="font-semibold text-[#0B1120]">CAREI CONTAINERS</strong> vend
        aux particuliers comme aux professionnels : stockage privé, garage véhicule ou moto,
        atelier de bricolage, abri de jardin sécurisé ou bureau indépendant.
      </p>
    ),
  },
  {
    id: 'dimensions-standard',
    topic: 'dimensions',
    topicLabel: "Dimensions (8' à 40')",
    question: 'Quelles sont les dimensions standard des conteneurs ?',
    plainAnswer:
      "Les principaux formats ISO disponibles sont les 8 pieds (2,44 m), 9 pieds (2,65 m), 10 pieds (2,99 m), 20 pieds (6,06 m), 30 pieds (9,12 m) et 40 pieds (12,19 m), en hauteur Standard (2,59 m) ou High Cube (2,89 m).",
    answer: (
      <p>
        Les conteneurs maritimes suivent les normes ISO internationales : largeurs standard de{' '}
        <strong className="font-semibold text-[#0B1120]">2,44 m</strong> (2,20 m pour le 8 pieds),
        hauteurs de <strong className="font-semibold text-[#0B1120]">2,59 m</strong> (Standard) ou{' '}
        <strong className="font-semibold text-[#0B1120]">2,89 m</strong> (High Cube +30 cm), et
        longueurs de 8, 9, 10, 20, 30 ou 40 pieds.
      </p>
    ),
  },
  {
    id: 'dim-8ft',
    topic: 'dimensions',
    topicLabel: "Dimensions (8' à 40')",
    question: 'Quelles sont les dimensions des conteneurs de 8 pieds ?',
    plainAnswer:
      'Un conteneur 8 pieds mesure environ 2,44 × 2,20 × 2,26 m à l’extérieur (2,28 × 2,11 × 2,05 m à l’intérieur), soit environ 4,8 m² au sol et 9,9 m³ de volume utile.',
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li><strong className="text-[#0B1120]">Extérieur :</strong> 2,44 m (L) × 2,20 m (l) × 2,26 m (H)</li>
        <li><strong className="text-[#0B1120]">Intérieur :</strong> 2,28 m (L) × 2,11 m (l) × 2,05 m (H)</li>
        <li><strong className="text-[#0B1120]">Surface / Volume :</strong> 4,8 m² • 9,9 m³ (4 palettes Europe)</li>
      </ul>
    ),
  },
  {
    id: 'dim-9ft',
    topic: 'dimensions',
    topicLabel: "Dimensions (8' à 40')",
    question: 'Quelles sont les dimensions des conteneurs de 9 pieds ?',
    plainAnswer:
      'Un conteneur 9 pieds mesure environ 2,65 × 2,20 × 2,26 m à l’extérieur (2,48 × 2,11 × 2,05 m à l’intérieur), soit environ 5,2 m² au sol et 10,7 m³ de volume.',
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li><strong className="text-[#0B1120]">Extérieur :</strong> 2,65 m (L) × 2,20 m (l) × 2,26 m (H)</li>
        <li><strong className="text-[#0B1120]">Intérieur :</strong> 2,48 m (L) × 2,11 m (l) × 2,05 m (H)</li>
        <li><strong className="text-[#0B1120]">Surface / Volume :</strong> 5,2 m² • 10,7 m³</li>
      </ul>
    ),
  },
  {
    id: 'dim-10ft',
    topic: 'dimensions',
    topicLabel: "Dimensions (8' à 40')",
    question: 'Quelles sont les dimensions des conteneurs de 10 pieds ?',
    plainAnswer:
      'Un conteneur 10 pieds mesure 2,99 × 2,44 × 2,59 m à l’extérieur (2,83 × 2,35 × 2,39 m à l’intérieur), soit 6,7 m² au sol et 15,9 m³ de volume.',
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li><strong className="text-[#0B1120]">Extérieur :</strong> 2,99 m (L) × 2,44 m (l) × 2,59 m (H)</li>
        <li><strong className="text-[#0B1120]">Intérieur :</strong> 2,83 m (L) × 2,35 m (l) × 2,39 m (H)</li>
        <li><strong className="text-[#0B1120]">Surface / Volume :</strong> 6,7 m² • 15,9 m³ (5 palettes Europe)</li>
      </ul>
    ),
  },
  {
    id: 'dim-20ft',
    topic: 'dimensions',
    topicLabel: "Dimensions (8' à 40')",
    question: 'Quelles sont les dimensions des conteneurs de 20 pieds ?',
    plainAnswer:
      'Un conteneur 20 pieds Standard mesure 6,06 × 2,44 × 2,59 m à l’extérieur (5,90 × 2,35 × 2,39 m à l’intérieur), soit 13,8 m² et 33,1 m³ (2,89 m de haut en version High Cube).',
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li><strong className="text-[#0B1120]">Extérieur :</strong> 6,06 m (L) × 2,44 m (l) × 2,59 m (H) — <em>2,89 m en High Cube</em></li>
        <li><strong className="text-[#0B1120]">Intérieur :</strong> 5,90 m (L) × 2,35 m (l) × 2,39 m (H)</li>
        <li><strong className="text-[#0B1120]">Surface / Volume :</strong> 13,8 m² • 33,1 m³ (11 palettes Europe)</li>
      </ul>
    ),
  },
  {
    id: 'dim-30ft',
    topic: 'dimensions',
    topicLabel: "Dimensions (8' à 40')",
    question: 'Quelles sont les dimensions des conteneurs de 30 pieds ?',
    plainAnswer:
      'Un conteneur 30 pieds mesure 9,12 × 2,44 × 2,59 m à l’extérieur (8,93 × 2,35 × 2,39 m à l’intérieur), soit environ 21 m² au sol et 50,1 m³ de volume.',
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li><strong className="text-[#0B1120]">Extérieur :</strong> 9,12 m (L) × 2,44 m (l) × 2,59 m (H)</li>
        <li><strong className="text-[#0B1120]">Intérieur :</strong> 8,93 m (L) × 2,35 m (l) × 2,39 m (H)</li>
        <li><strong className="text-[#0B1120]">Surface / Volume :</strong> 21,0 m² • 50,1 m³ (18 palettes Europe)</li>
      </ul>
    ),
  },
  {
    id: 'dim-40ft',
    topic: 'dimensions',
    topicLabel: "Dimensions (8' à 40')",
    question: 'Quelles sont les dimensions des conteneurs de 40 pieds ?',
    plainAnswer:
      'Un conteneur 40 pieds mesure 12,19 × 2,44 × 2,59 m en Standard (2,89 m en High Cube) à l’extérieur, soit 28,3 m² au sol et 67,7 à 76,2 m³ de volume utile.',
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li><strong className="text-[#0B1120]">Extérieur :</strong> 12,19 m (L) × 2,44 m (l) × 2,59 m (Std) ou 2,89 m (High Cube)</li>
        <li><strong className="text-[#0B1120]">Intérieur :</strong> 12,03 m (L) × 2,35 m (l) × 2,39 m (Std) ou 2,69 m (HC)</li>
        <li><strong className="text-[#0B1120]">Surface / Volume :</strong> 28,3 m² • 67,7 m³ à 76,2 m³ (25 palettes Europe)</li>
      </ul>
    ),
  },
  {
    id: 'achat-ht',
    topic: 'livraison',
    topicLabel: 'Livraison & Paiement',
    question: 'Puis-je acheter un conteneur hors taxe ?',
    plainAnswer:
      'Oui, les entreprises éligibles disposant d’un numéro de TVA intracommunautaire valide (hors France) ou pour l’exportation hors UE peuvent facturer hors taxes après vérification des justificatifs.',
    answer: (
      <p>
        Oui. Les sociétés assujetties disposant d&apos;un numéro de TVA intracommunautaire valide
        (livraison UE hors France) ou les opérations d&apos;exportation hors Union européenne
        peuvent bénéficier d&apos;une facturation HT après vérification des pièces justificatives.
      </p>
    ),
  },
  {
    id: 'moyens-paiement',
    topic: 'livraison',
    topicLabel: 'Livraison & Paiement',
    question: 'Quels moyens de paiement acceptez-vous ?',
    plainAnswer:
      'Nous acceptons le virement bancaire (SEPA), la carte bancaire sécurisée (Visa, Mastercard), PayPal ainsi que des solutions de financement professionnel et particulier sur dossier.',
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li><strong className="text-[#0B1120]">Virement bancaire (SEPA)</strong> sur facture proforma</li>
        <li><strong className="text-[#0B1120]">Carte bancaire sécurisée</strong> (Visa, Mastercard)</li>
        <li><strong className="text-[#0B1120]">PayPal</strong></li>
        <li><strong className="text-[#0B1120]">Financement / Paiement échelonné</strong> sur étude</li>
      </ul>
    ),
  },
  {
    id: 'delais-livraison',
    topic: 'livraison',
    topicLabel: 'Livraison & Paiement',
    question: 'Quels sont les délais de livraison des conteneurs ?',
    plainAnswer:
      'Pour les unités en stock standard, la livraison intervient généralement sous 5 à 10 jours ouvrés partout en France après validation de commande.',
    answer: (
      <p>
        Pour nos conteneurs, bungalows et remorques disponibles en stock, le délai moyen de
        livraison est de <strong className="font-semibold text-[#0B1120]">5 à 10 jours ouvrés</strong>{' '}
        partout en France après confirmation de la commande. Les aménagements sur mesure font
        l&apos;objet d&apos;un planning précisé sur votre devis.
      </p>
    ),
  },
  {
    id: 'deroulement-livraison',
    topic: 'livraison',
    topicLabel: 'Livraison & Paiement',
    question: "Comment se passe la livraison d'un conteneur ?",
    plainAnswer:
      'La livraison s’effectue par camion-grue (déchargement autonome sur votre terrain) ou plateau porte-conteneur si vous disposez de votre propre engin de levage.',
    answer: (
      <p>
        Nos partenaires assurent la livraison par <strong className="font-semibold text-[#0B1120]">camion-grue</strong>{' '}
        pour poser directement le conteneur à l&apos;emplacement prévu (sol stabilisé et accès poids
        lourd dégagé), ou par plateau porte-conteneur si vous disposez d&apos;un moyen de levage sur
        site. Un rendez-vous est planifié à l&apos;avance avec vous.
      </p>
    ),
  },
  {
    id: 'livraison-europe',
    topic: 'livraison',
    topicLabel: 'Livraison & Paiement',
    question: "Est-ce que vous livrez dans toute l'Europe ?",
    plainAnswer:
      "Oui, CAREI CONTAINERS livre partout en France métropolitaine ainsi que dans les pays européens limitrophes et en Europe continentale sur devis transport.",
    answer: (
      <p>
        Oui. Nous livrons dans toute la France métropolitaine ainsi qu&apos;en Belgique, Suisse,
        Luxembourg, Allemagne, Espagne, Italie et dans l&apos;ensemble de l&apos;Europe continentale
        grâce à notre réseau de dépôts et transporteurs spécialisés.
      </p>
    ),
  },
  {
    id: 'garanties-produits',
    topic: 'garanties',
    topicLabel: 'Garanties & SAV',
    question: 'Quelles sont les garanties pour vos produits ?',
    plainAnswer:
      "Nos conteneurs neufs, One Trip et d'occasion bénéficient d'une garantie d'étanchéité et de conformité structurelle (de 6 mois à 10 ans selon les gammes), et nos remorques neuves profitent de la garantie constructeur.",
    answer: (
      <p>
        Nos produits disposent d&apos;une garantie adaptée à leur gamme (indiquée sur chaque fiche
        produit, allant de 6 mois sur l&apos;occasion contrôlée jusqu&apos;à 5 à 10 ans sur les
        structures neuves et remorques constructeurs). Consultez également notre page dédiée{' '}
        <Link href="/garantie" className="text-[#EA580C] font-semibold hover:underline">
          Garantie
        </Link>
        .
      </p>
    ),
  },
  {
    id: 'couverture-garantie',
    topic: 'garanties',
    topicLabel: 'Garanties & SAV',
    question: 'Que couvre la garantie de mes produits ?',
    plainAnswer:
      'La garantie couvre l’étanchéité à l’eau et à l’air, l’intégrité structurelle (soudures, montants, plancher) ainsi que le bon fonctionnement des équipements livrés (groupe froid révisé, tableau électrique, essieux de remorque), hors usure normale ou mauvaise utilisation.',
    answer: (
      <p>
        La garantie couvre les défauts d&apos;étanchéité à l&apos;eau et à l&apos;air,
        l&apos;intégrité structurelle du châssis et des portes, ainsi que le bon fonctionnement des
        équipements fournis (installation électrique, groupe frigorifique révisé, trains roulants
        de remorque), hors chocs extérieurs, surcharge ou défaut de calage sur sol instable.
      </p>
    ),
  },
  {
    id: 'reclamation-garantie',
    topic: 'garanties',
    topicLabel: 'Garanties & SAV',
    question: 'Comment faire une réclamation sous garantie ?',
    plainAnswer:
      'Contactez notre service après-vente par e-mail à contact@careicontainers.com ou au +33 7 54 01 40 68 avec votre numéro de commande/facture et des photos du point constaté.',
    answer: (
      <p>
        Il vous suffit de contacter notre service client à{' '}
        <a href="mailto:contact@careicontainers.com" className="text-[#EA580C] font-semibold hover:underline">
          contact@careicontainers.com
        </a>{' '}
        ou par téléphone au{' '}
        <a href="tel:+33754014068" className="text-[#EA580C] font-semibold hover:underline">
          +33 7 54 01 40 68
        </a>{' '}
        en joignant votre numéro de facture et quelques photos ou vidéos afin que notre équipe
        technique intervienne rapidement.
      </p>
    ),
  },
];

export default function HGFPageContent() {
  const [activeTopic, setActiveTopic] = useState<'all' | FaqTopic>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(['one-trip', 'personnalisation']);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (activeTopic !== 'all' && item.topic !== activeTopic) return false;
      if (q) {
        return (
          item.question.toLowerCase().includes(q) ||
          item.plainAnswer.toLowerCase().includes(q) ||
          item.topicLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeTopic, searchQuery]);

  const midpoint = Math.ceil(filteredItems.length / 2);
  const leftItems = filteredItems.slice(0, midpoint);
  const rightItems = filteredItems.slice(midpoint);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.plainAnswer,
      },
    })),
  };

  const renderItem = (item: FaqEntry) => {
    const isOpen = openIds.includes(item.id);
    return (
      <div
        key={item.id}
        className={`rounded-2xl transition-all duration-200 border bg-white ${
          isOpen
            ? 'border-[#EA580C] shadow-md shadow-orange-600/5'
            : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        <button
          type="button"
          onClick={() => toggleItem(item.id)}
          aria-expanded={isOpen}
          className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 cursor-pointer"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#EA580C] block mb-1">
              {item.topicLabel}
            </span>
            <span className="text-sm sm:text-[15px] font-bold text-[#0B1120] leading-snug block">
              {item.question}
            </span>
          </div>
          <span
            className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
              isOpen ? 'bg-[#EA580C] text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            <div className="pt-3">{item.answer}</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      {/* Dark Architectural Hero Banner + Live Search */}
      <section className="bg-[#0B1120] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase text-orange-300">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span>CENTRE D&apos;AIDE CAREI CONTAINERS</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4">
            Questions fréquemment posées
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Tout savoir sur nos conteneurs maritimes, isolés, frigorifiques, bungalows, tiny homes,
            dimensions de 8 à 40 pieds, livraison camion-grue et garanties.
          </p>

          {/* Live Search Input */}
          <div className="mt-7 max-w-xl mx-auto relative">
            <svg
              className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une question (ex: 20 pieds, grue, One Trip, TVA, garantie...)"
              className="w-full h-12 pl-12 pr-4 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
            />
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Topic Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {FAQ_TOPICS.map((topic) => {
            const count =
              topic.id === 'all'
                ? FAQ_ITEMS.length
                : FAQ_ITEMS.filter((i) => i.topic === topic.id).length;
            const active = activeTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveTopic(topic.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-[#EA580C] text-white border-[#EA580C] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {topic.label}{' '}
                <span className={`ml-1 tabular-nums ${active ? 'text-orange-100' : 'text-slate-400'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Balanced Accordion Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-start">
            <div className="space-y-3.5">{leftItems.map(renderItem)}</div>
            <div className="space-y-3.5">{rightItems.map(renderItem)}</div>
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0B1120]">
              Aucune question ne correspond à &laquo; {searchQuery} &raquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTopic('all');
              }}
              className="mt-4 inline-flex items-center rounded-xl bg-[#0B1120] hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 transition"
            >
              Afficher les {FAQ_ITEMS.length} questions
            </button>
          </div>
        )}

        {/* Bottom CTA Card */}
        <div className="mt-14 rounded-3xl bg-[#0B1120] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FB923C]">
              Conseiller dédié • Nice, France
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
              Vous avez une autre question ou un besoin sur mesure ?
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-2xl">
              Appelez-nous directement au{' '}
              <a href="tel:+33754014068" className="text-white font-bold underline hover:text-orange-300">
                +33 7 54 01 40 68
              </a>{' '}
              ou écrivez-nous sur{' '}
              <a
                href="mailto:contact@careicontainers.com"
                className="text-white font-bold underline hover:text-orange-300"
              >
                contact@careicontainers.com
              </a>
              .
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-orange-600/25 transition shrink-0"
          >
            <span>Nous contacter</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </main>
    </div>
  );
}
