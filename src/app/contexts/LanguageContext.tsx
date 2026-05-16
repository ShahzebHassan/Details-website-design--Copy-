import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'de' | 'fr' | 'nl' | 'pl';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'nav.services': 'Services',
    'nav.coverage': 'Coverage',
    'nav.how-it-works': 'How It Works',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'header.get-quote': 'Get a Quote',

    // Hero
    'hero.title': 'Cross-Border\nPallet Delivery',
    'hero.subtitle': 'Book and move your pallets across Europe with instant online quotes. Simple, transparent, and reliable cross-border pallet freight.',
    'hero.cta-quote': 'Get Instant Quote',
    'hero.cta-network': 'How It Works',

    // Stats
    'stats.countries': '6 Countries',
    'stats.countries-label': 'Coverage at Launch',
    'stats.instant': 'Instant Quotes',
    'stats.instant-label': 'Online Booking',
    'stats.cross-border': 'Cross-Border',
    'stats.cross-border-label': 'Pallet Specialist',
    'stats.warehouses': 'Multiple Hubs',
    'stats.warehouses-label': 'Strategic Locations',

    // How It Works
    'how.title': 'How It Works',
    'how.subtitle': 'Simple online booking process for cross-border pallet deliveries',
    'how.step1.title': 'Enter Details',
    'how.step1.desc': 'Input pickup and delivery postcodes, pallet dimensions, weight, and quantity',
    'how.step2.title': 'Get Instant Quote',
    'how.step2.desc': 'Receive transparent pricing based on your route and requirements',
    'how.step3.title': 'Upload Documents',
    'how.step3.desc': 'Upload customs and clearance documents for cross-border shipments',
    'how.step4.title': 'Book & Pay Online',
    'how.step4.desc': 'Complete secure checkout and receive instant booking confirmation',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Specialized pallet distribution solutions across European borders',
    'services.cross-border.title': 'Cross-Border Pallet Freight',
    'services.cross-border.desc': 'Seamless pallet delivery from Poland, Germany, Netherlands, Belgium, and France to UK',
    'services.uk.title': 'UK Pallet Distribution',
    'services.uk.desc': 'Comprehensive nationwide pallet delivery network covering all UK regions',
    'services.instant.title': 'Instant Online Quotes',
    'services.instant.desc': 'Get transparent pricing immediately with our online rate calculator',
    'services.tracking.title': 'Customer Portal',
    'services.tracking.desc': 'Manage bookings, track shipments, upload documents, and save addresses',
    'services.customs.title': 'Customs Clearance',
    'services.customs.desc': 'Simplified documentation and customs handling for international shipments',
    'services.warehouse.title': 'Multiple Warehouses',
    'services.warehouse.desc': 'Strategic warehouse locations across Europe for efficient pallet consolidation',

    // Coverage
    'coverage.title': 'Coverage',
    'coverage.subtitle': 'Available Routes at Launch',
    'coverage.route1': 'Poland → UK',
    'coverage.route2': 'Germany → UK',
    'coverage.route3': 'Netherlands → UK',
    'coverage.route4': 'Belgium → UK',
    'coverage.route5': 'France → UK',
    'coverage.route6': 'Within UK',
    'coverage.expansion': 'Expanding Soon',
    'coverage.expansion-desc': 'We will soon cover all European route combinations including Poland to Germany, UK to France, and more.',

    // Why Choose
    'why.title': 'Why Choose Euro Pallet Network',
    'why.online.title': 'Online Quote & Booking',
    'why.online.desc': 'Instant rates and booking for cross-border pallet deliveries - something very few companies offer',
    'why.pallet.title': 'Pallet-Based Specialist',
    'why.pallet.desc': 'Specialized in pallet freight, not just full truckloads or containers',
    'why.transparent.title': 'Transparent Pricing',
    'why.transparent.desc': 'Clear, upfront pricing with no hidden fees or surprises',
    'why.network.title': 'European Network',
    'why.network.desc': 'Connected warehouses across key European markets for efficient freight movement',

    // CTA
    'cta.member.title': 'Ready to Ship Your Pallets?',
    'cta.member.desc': 'Get instant quotes and book your cross-border pallet delivery online',
    'cta.member.button': 'Get Started',
    'cta.quote.title': 'Need a Custom Quote?',
    'cta.quote.desc': 'For large shipments or custom requirements, our team is here to help',
    'cta.quote.button': 'Contact Us',

    // Quote Form
    'form.title': 'Get Instant Quote',
    'form.subtitle': 'Enter your shipment details for transparent pricing',
    'form.pickup': 'Pickup Postcode',
    'form.delivery': 'Delivery Postcode',
    'form.pallets': 'Number of Pallets',
    'form.weight': 'Weight per Pallet (kg)',
    'form.length': 'Length (cm)',
    'form.width': 'Width (cm)',
    'form.height': 'Height (cm)',
    'form.submit': 'Calculate Price',

    // Footer
    'footer.about': 'About',
    'footer.about-text': 'Euro Pallet Network is an online service for booking and moving pallets across European borders with instant quotes and transparent pricing.',
    'footer.services': 'Services',
    'footer.resources': 'Resources',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',
  },
  de: {
    // Header
    'nav.services': 'Dienstleistungen',
    'nav.coverage': 'Abdeckung',
    'nav.how-it-works': 'Wie es funktioniert',
    'nav.about': 'Über uns',
    'nav.contact': 'Kontakt',
    'header.get-quote': 'Angebot erhalten',

    // Hero
    'hero.title': 'Grenzüberschreitende\nPalettenlieferung',
    'hero.subtitle': 'Buchen und transportieren Sie Ihre Paletten in ganz Europa mit sofortigen Online-Angeboten. Einfach, transparent und zuverlässig.',
    'hero.cta-quote': 'Sofortangebot',
    'hero.cta-network': 'Wie es funktioniert',

    // Stats
    'stats.countries': '6 Länder',
    'stats.countries-label': 'Abdeckung beim Start',
    'stats.instant': 'Sofortige Angebote',
    'stats.instant-label': 'Online-Buchung',
    'stats.cross-border': 'Grenzüberschreitend',
    'stats.cross-border-label': 'Paletten-Spezialist',
    'stats.warehouses': 'Mehrere Hubs',
    'stats.warehouses-label': 'Strategische Standorte',

    // How It Works
    'how.title': 'Wie es funktioniert',
    'how.subtitle': 'Einfacher Online-Buchungsprozess für grenzüberschreitende Palettenlieferungen',
    'how.step1.title': 'Details eingeben',
    'how.step1.desc': 'Geben Sie Abholungs- und Lieferpostleitzahlen, Palettenmaße, Gewicht und Menge ein',
    'how.step2.title': 'Sofortangebot erhalten',
    'how.step2.desc': 'Erhalten Sie transparente Preise basierend auf Ihrer Route und Anforderungen',
    'how.step3.title': 'Dokumente hochladen',
    'how.step3.desc': 'Laden Sie Zoll- und Abfertigungsdokumente für grenzüberschreitende Sendungen hoch',
    'how.step4.title': 'Online buchen & bezahlen',
    'how.step4.desc': 'Schließen Sie den sicheren Checkout ab und erhalten Sie eine sofortige Buchungsbestätigung',

    // Services
    'services.title': 'Unsere Dienstleistungen',
    'services.subtitle': 'Spezialisierte Paletten-Vertriebslösungen über europäische Grenzen hinweg',
    'services.cross-border.title': 'Grenzüberschreitende Palettenfracht',
    'services.cross-border.desc': 'Nahtlose Palettenlieferung von Polen, Deutschland, Niederlande, Belgien und Frankreich nach UK',
    'services.uk.title': 'UK-Palettenverteilung',
    'services.uk.desc': 'Umfassendes landesweites Palettenlieferungsnetz für alle UK-Regionen',
    'services.instant.title': 'Sofortige Online-Angebote',
    'services.instant.desc': 'Erhalten Sie mit unserem Online-Preisrechner sofort transparente Preise',
    'services.tracking.title': 'Kundenportal',
    'services.tracking.desc': 'Verwalten Sie Buchungen, verfolgen Sie Sendungen, laden Sie Dokumente hoch und speichern Sie Adressen',
    'services.customs.title': 'Zollabfertigung',
    'services.customs.desc': 'Vereinfachte Dokumentation und Zollabwicklung für internationale Sendungen',
    'services.warehouse.title': 'Mehrere Lager',
    'services.warehouse.desc': 'Strategische Lagerstandorte in ganz Europa für effiziente Palettenkonsolidierung',

    // Coverage
    'coverage.title': 'Abdeckung',
    'coverage.subtitle': 'Verfügbare Routen beim Start',
    'coverage.route1': 'Polen → UK',
    'coverage.route2': 'Deutschland → UK',
    'coverage.route3': 'Niederlande → UK',
    'coverage.route4': 'Belgien → UK',
    'coverage.route5': 'Frankreich → UK',
    'coverage.route6': 'Innerhalb UK',
    'coverage.expansion': 'Bald erweitert',
    'coverage.expansion-desc': 'Wir werden bald alle europäischen Routenkombinationen abdecken, einschließlich Polen nach Deutschland, UK nach Frankreich und mehr.',

    // Why Choose
    'why.title': 'Warum Euro Pallet Network wählen',
    'why.online.title': 'Online-Angebot & Buchung',
    'why.online.desc': 'Sofortige Tarife und Buchung für grenzüberschreitende Palettenlieferungen - etwas, das sehr wenige Unternehmen bieten',
    'why.pallet.title': 'Paletten-Spezialist',
    'why.pallet.desc': 'Spezialisiert auf Palettenfracht, nicht nur volle LKW-Ladungen oder Container',
    'why.transparent.title': 'Transparente Preisgestaltung',
    'why.transparent.desc': 'Klare, Vorabpreise ohne versteckte Gebühren oder Überraschungen',
    'why.network.title': 'Europäisches Netzwerk',
    'why.network.desc': 'Verbundene Lager in wichtigen europäischen Märkten für effiziente Frachtbewegung',

    // CTA
    'cta.member.title': 'Bereit, Ihre Paletten zu versenden?',
    'cta.member.desc': 'Holen Sie sich sofortige Angebote und buchen Sie Ihre grenzüberschreitende Palettenlieferung online',
    'cta.member.button': 'Jetzt starten',
    'cta.quote.title': 'Benötigen Sie ein individuelles Angebot?',
    'cta.quote.desc': 'Für große Sendungen oder spezielle Anforderungen ist unser Team für Sie da',
    'cta.quote.button': 'Kontaktieren Sie uns',

    // Quote Form
    'form.title': 'Sofortangebot erhalten',
    'form.subtitle': 'Geben Sie Ihre Versanddetails für transparente Preise ein',
    'form.pickup': 'Abholpostleitzahl',
    'form.delivery': 'Lieferpostleitzahl',
    'form.pallets': 'Anzahl der Paletten',
    'form.weight': 'Gewicht pro Palette (kg)',
    'form.length': 'Länge (cm)',
    'form.width': 'Breite (cm)',
    'form.height': 'Höhe (cm)',
    'form.submit': 'Preis berechnen',

    // Footer
    'footer.about': 'Über uns',
    'footer.about-text': 'Euro Pallet Network ist ein Online-Service für die Buchung und den Transport von Paletten über europäische Grenzen hinweg mit sofortigen Angeboten und transparenten Preisen.',
    'footer.services': 'Dienstleistungen',
    'footer.resources': 'Ressourcen',
    'footer.contact': 'Kontakt',
    'footer.rights': 'Alle Rechte vorbehalten.',
  },
  fr: {
    // Header
    'nav.services': 'Services',
    'nav.coverage': 'Couverture',
    'nav.how-it-works': 'Comment ça marche',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'header.get-quote': 'Obtenir un devis',

    // Hero
    'hero.title': 'Livraison de Palettes\nTransfrontalière',
    'hero.subtitle': 'Réservez et déplacez vos palettes à travers l\'Europe avec des devis en ligne instantanés. Simple, transparent et fiable.',
    'hero.cta-quote': 'Devis instantané',
    'hero.cta-network': 'Comment ça marche',

    // Stats
    'stats.countries': '6 Pays',
    'stats.countries-label': 'Couverture au lancement',
    'stats.instant': 'Devis instantanés',
    'stats.instant-label': 'Réservation en ligne',
    'stats.cross-border': 'Transfrontalier',
    'stats.cross-border-label': 'Spécialiste des palettes',
    'stats.warehouses': 'Plusieurs hubs',
    'stats.warehouses-label': 'Emplacements stratégiques',

    // How It Works
    'how.title': 'Comment ça marche',
    'how.subtitle': 'Processus de réservation en ligne simple pour les livraisons de palettes transfrontalières',
    'how.step1.title': 'Entrez les détails',
    'how.step1.desc': 'Saisissez les codes postaux d\'enlèvement et de livraison, dimensions, poids et quantité des palettes',
    'how.step2.title': 'Obtenez un devis instantané',
    'how.step2.desc': 'Recevez des tarifs transparents basés sur votre itinéraire et vos besoins',
    'how.step3.title': 'Téléchargez les documents',
    'how.step3.desc': 'Téléchargez les documents douaniers et de dédouanement pour les envois transfrontaliers',
    'how.step4.title': 'Réservez et payez en ligne',
    'how.step4.desc': 'Effectuez un paiement sécurisé et recevez une confirmation de réservation instantanée',

    // Services
    'services.title': 'Nos Services',
    'services.subtitle': 'Solutions de distribution de palettes spécialisées à travers les frontières européennes',
    'services.cross-border.title': 'Fret de palettes transfrontalier',
    'services.cross-border.desc': 'Livraison transparente de palettes de Pologne, Allemagne, Pays-Bas, Belgique et France vers UK',
    'services.uk.title': 'Distribution de palettes UK',
    'services.uk.desc': 'Réseau complet de livraison de palettes couvrant toutes les régions du Royaume-Uni',
    'services.instant.title': 'Devis en ligne instantanés',
    'services.instant.desc': 'Obtenez des tarifs transparents immédiatement avec notre calculateur de tarifs en ligne',
    'services.tracking.title': 'Portail client',
    'services.tracking.desc': 'Gérez les réservations, suivez les expéditions, téléchargez des documents et enregistrez des adresses',
    'services.customs.title': 'Dédouanement',
    'services.customs.desc': 'Documentation simplifiée et traitement douanier pour les envois internationaux',
    'services.warehouse.title': 'Plusieurs entrepôts',
    'services.warehouse.desc': 'Emplacements d\'entrepôts stratégiques en Europe pour une consolidation efficace des palettes',

    // Coverage
    'coverage.title': 'Couverture',
    'coverage.subtitle': 'Routes disponibles au lancement',
    'coverage.route1': 'Pologne → UK',
    'coverage.route2': 'Allemagne → UK',
    'coverage.route3': 'Pays-Bas → UK',
    'coverage.route4': 'Belgique → UK',
    'coverage.route5': 'France → UK',
    'coverage.route6': 'Dans UK',
    'coverage.expansion': 'Expansion prochaine',
    'coverage.expansion-desc': 'Nous couvrirons bientôt toutes les combinaisons de routes européennes, y compris Pologne vers Allemagne, UK vers France et plus encore.',

    // Why Choose
    'why.title': 'Pourquoi choisir Euro Pallet Network',
    'why.online.title': 'Devis et réservation en ligne',
    'why.online.desc': 'Tarifs instantanés et réservation pour les livraisons de palettes transfrontalières - quelque chose que très peu d\'entreprises offrent',
    'why.pallet.title': 'Spécialiste des palettes',
    'why.pallet.desc': 'Spécialisé dans le fret de palettes, pas seulement les chargements complets de camions ou conteneurs',
    'why.transparent.title': 'Tarification transparente',
    'why.transparent.desc': 'Prix clairs et initiaux sans frais cachés ni surprises',
    'why.network.title': 'Réseau européen',
    'why.network.desc': 'Entrepôts connectés sur les principaux marchés européens pour un mouvement de fret efficace',

    // CTA
    'cta.member.title': 'Prêt à expédier vos palettes?',
    'cta.member.desc': 'Obtenez des devis instantanés et réservez votre livraison de palettes transfrontalière en ligne',
    'cta.member.button': 'Commencer',
    'cta.quote.title': 'Besoin d\'un devis personnalisé?',
    'cta.quote.desc': 'Pour les grands envois ou les besoins personnalisés, notre équipe est là pour vous aider',
    'cta.quote.button': 'Nous contacter',

    // Quote Form
    'form.title': 'Obtenir un devis instantané',
    'form.subtitle': 'Entrez les détails de votre envoi pour des tarifs transparents',
    'form.pickup': 'Code postal d\'enlèvement',
    'form.delivery': 'Code postal de livraison',
    'form.pallets': 'Nombre de palettes',
    'form.weight': 'Poids par palette (kg)',
    'form.length': 'Longueur (cm)',
    'form.width': 'Largeur (cm)',
    'form.height': 'Hauteur (cm)',
    'form.submit': 'Calculer le prix',

    // Footer
    'footer.about': 'À propos',
    'footer.about-text': 'Euro Pallet Network est un service en ligne pour réserver et déplacer des palettes à travers les frontières européennes avec des devis instantanés et des prix transparents.',
    'footer.services': 'Services',
    'footer.resources': 'Ressources',
    'footer.contact': 'Contact',
    'footer.rights': 'Tous droits réservés.',
  },
  nl: {
    // Header
    'nav.services': 'Diensten',
    'nav.coverage': 'Dekking',
    'nav.how-it-works': 'Hoe het werkt',
    'nav.about': 'Over ons',
    'nav.contact': 'Contact',
    'header.get-quote': 'Offerte aanvragen',

    // Hero
    'hero.title': 'Grensoverschrijdende\nPalletbezorging',
    'hero.subtitle': 'Boek en verplaats uw pallets door heel Europa met directe online offertes. Eenvoudig, transparant en betrouwbaar.',
    'hero.cta-quote': 'Directe offerte',
    'hero.cta-network': 'Hoe het werkt',

    // Stats
    'stats.countries': '6 Landen',
    'stats.countries-label': 'Dekking bij lancering',
    'stats.instant': 'Directe offertes',
    'stats.instant-label': 'Online boeken',
    'stats.cross-border': 'Grensoverschrijdend',
    'stats.cross-border-label': 'Pallet specialist',
    'stats.warehouses': 'Meerdere hubs',
    'stats.warehouses-label': 'Strategische locaties',

    // How It Works
    'how.title': 'Hoe het werkt',
    'how.subtitle': 'Eenvoudig online boekingsproces voor grensoverschrijdende palletbezorgingen',
    'how.step1.title': 'Details invoeren',
    'how.step1.desc': 'Voer ophaal- en bezorgpostcodes, palletafmetingen, gewicht en aantal in',
    'how.step2.title': 'Ontvang directe offerte',
    'how.step2.desc': 'Ontvang transparante prijzen op basis van uw route en vereisten',
    'how.step3.title': 'Documenten uploaden',
    'how.step3.desc': 'Upload douane- en klaringsdocumenten voor grensoverschrijdende zendingen',
    'how.step4.title': 'Online boeken & betalen',
    'how.step4.desc': 'Voltooi veilige afrekening en ontvang directe boekingsbevestiging',

    // Services
    'services.title': 'Onze Diensten',
    'services.subtitle': 'Gespecialiseerde palletdistributie-oplossingen over Europese grenzen',
    'services.cross-border.title': 'Grensoverschrijdend palletvracht',
    'services.cross-border.desc': 'Naadloze palletbezorging van Polen, Duitsland, Nederland, België en Frankrijk naar UK',
    'services.uk.title': 'UK palletdistributie',
    'services.uk.desc': 'Uitgebreid landelijk palletbezorgingsnetwerk dat alle UK-regio\'s dekt',
    'services.instant.title': 'Directe online offertes',
    'services.instant.desc': 'Krijg direct transparante prijzen met onze online tariefcalculator',
    'services.tracking.title': 'Klantportaal',
    'services.tracking.desc': 'Beheer boekingen, volg zendingen, upload documenten en bewaar adressen',
    'services.customs.title': 'Douane-inklaring',
    'services.customs.desc': 'Vereenvoudigde documentatie en douaneafhandeling voor internationale zendingen',
    'services.warehouse.title': 'Meerdere magazijnen',
    'services.warehouse.desc': 'Strategische magazijnlocaties in heel Europa voor efficiënte palletconsolidatie',

    // Coverage
    'coverage.title': 'Dekking',
    'coverage.subtitle': 'Beschikbare routes bij lancering',
    'coverage.route1': 'Polen → UK',
    'coverage.route2': 'Duitsland → UK',
    'coverage.route3': 'Nederland → UK',
    'coverage.route4': 'België → UK',
    'coverage.route5': 'Frankrijk → UK',
    'coverage.route6': 'Binnen UK',
    'coverage.expansion': 'Binnenkort uitgebreid',
    'coverage.expansion-desc': 'We zullen binnenkort alle Europese routecombinaties dekken, waaronder Polen naar Duitsland, UK naar Frankrijk en meer.',

    // Why Choose
    'why.title': 'Waarom kiezen voor Euro Pallet Network',
    'why.online.title': 'Online offerte & boeking',
    'why.online.desc': 'Directe tarieven en boeking voor grensoverschrijdende palletbezorgingen - iets wat zeer weinig bedrijven bieden',
    'why.pallet.title': 'Pallet specialist',
    'why.pallet.desc': 'Gespecialiseerd in palletvracht, niet alleen volledige vrachtwagens of containers',
    'why.transparent.title': 'Transparante prijzen',
    'why.transparent.desc': 'Duidelijke, voorafgaande prijzen zonder verborgen kosten of verrassingen',
    'why.network.title': 'Europees netwerk',
    'why.network.desc': 'Verbonden magazijnen in belangrijke Europese markten voor efficiënte vracht beweging',

    // CTA
    'cta.member.title': 'Klaar om uw pallets te verzenden?',
    'cta.member.desc': 'Krijg directe offertes en boek uw grensoverschrijdende palletbezorging online',
    'cta.member.button': 'Begin nu',
    'cta.quote.title': 'Aangepaste offerte nodig?',
    'cta.quote.desc': 'Voor grote zendingen of aangepaste vereisten staat ons team voor u klaar',
    'cta.quote.button': 'Neem contact op',

    // Quote Form
    'form.title': 'Directe offerte aanvragen',
    'form.subtitle': 'Voer uw verzendgegevens in voor transparante prijzen',
    'form.pickup': 'Ophaalpostcode',
    'form.delivery': 'Bezorgpostcode',
    'form.pallets': 'Aantal pallets',
    'form.weight': 'Gewicht per pallet (kg)',
    'form.length': 'Lengte (cm)',
    'form.width': 'Breedte (cm)',
    'form.height': 'Hoogte (cm)',
    'form.submit': 'Bereken prijs',

    // Footer
    'footer.about': 'Over ons',
    'footer.about-text': 'Euro Pallet Network is een online service voor het boeken en verplaatsen van pallets over Europese grenzen met directe offertes en transparante prijzen.',
    'footer.services': 'Diensten',
    'footer.resources': 'Bronnen',
    'footer.contact': 'Contact',
    'footer.rights': 'Alle rechten voorbehouden.',
  },
  pl: {
    // Header
    'nav.services': 'Usługi',
    'nav.coverage': 'Zasięg',
    'nav.how-it-works': 'Jak to działa',
    'nav.about': 'O nas',
    'nav.contact': 'Kontakt',
    'header.get-quote': 'Uzyskaj wycenę',

    // Hero
    'hero.title': 'Transgraniczne\nDostawy Palet',
    'hero.subtitle': 'Zarezerwuj i przenieś swoje palety w całej Europie z natychmiastowymi ofertami online. Proste, przejrzyste i niezawodne.',
    'hero.cta-quote': 'Natychmiastowa wycena',
    'hero.cta-network': 'Jak to działa',

    // Stats
    'stats.countries': '6 Krajów',
    'stats.countries-label': 'Zasięg na start',
    'stats.instant': 'Natychmiastowe wyceny',
    'stats.instant-label': 'Rezerwacja online',
    'stats.cross-border': 'Transgranicznie',
    'stats.cross-border-label': 'Specjalista od palet',
    'stats.warehouses': 'Wiele centrów',
    'stats.warehouses-label': 'Strategiczne lokalizacje',

    // How It Works
    'how.title': 'Jak to działa',
    'how.subtitle': 'Prosty proces rezerwacji online dla transgranicznych dostaw palet',
    'how.step1.title': 'Wprowadź szczegóły',
    'how.step1.desc': 'Wprowadź kody pocztowe odbioru i dostawy, wymiary palet, wagę i ilość',
    'how.step2.title': 'Otrzymaj natychmiastową wycenę',
    'how.step2.desc': 'Otrzymaj przejrzyste ceny w oparciu o Twoją trasę i wymagania',
    'how.step3.title': 'Prześlij dokumenty',
    'how.step3.desc': 'Prześlij dokumenty celne i odprawowe dla przesyłek transgranicznych',
    'how.step4.title': 'Zarezerwuj i zapłać online',
    'how.step4.desc': 'Dokonaj bezpiecznej płatności i otrzymaj natychmiastowe potwierdzenie rezerwacji',

    // Services
    'services.title': 'Nasze Usługi',
    'services.subtitle': 'Specjalistyczne rozwiązania dystrybucji palet przez granice europejskie',
    'services.cross-border.title': 'Transgraniczny transport palet',
    'services.cross-border.desc': 'Bezproblemowa dostawa palet z Polski, Niemiec, Holandii, Belgii i Francji do UK',
    'services.uk.title': 'Dystrybucja palet w UK',
    'services.uk.desc': 'Kompleksowa ogólnokrajowa sieć dostaw palet obejmująca wszystkie regiony UK',
    'services.instant.title': 'Natychmiastowe wyceny online',
    'services.instant.desc': 'Uzyskaj natychmiastowe przejrzyste ceny dzięki naszemu kalkulatorowi cenowemu online',
    'services.tracking.title': 'Portal klienta',
    'services.tracking.desc': 'Zarządzaj rezerwacjami, śledź przesyłki, przesyłaj dokumenty i zapisuj adresy',
    'services.customs.title': 'Odprawa celna',
    'services.customs.desc': 'Uproszczona dokumentacja i obsługa celna dla przesyłek międzynarodowych',
    'services.warehouse.title': 'Wiele magazynów',
    'services.warehouse.desc': 'Strategiczne lokalizacje magazynów w całej Europie dla efektywnej konsolidacji palet',

    // Coverage
    'coverage.title': 'Zasięg',
    'coverage.subtitle': 'Dostępne trasy na start',
    'coverage.route1': 'Polska → UK',
    'coverage.route2': 'Niemcy → UK',
    'coverage.route3': 'Holandia → UK',
    'coverage.route4': 'Belgia → UK',
    'coverage.route5': 'Francja → UK',
    'coverage.route6': 'W UK',
    'coverage.expansion': 'Wkrótce rozszerzenie',
    'coverage.expansion-desc': 'Wkrótce obejmiemy wszystkie kombinacje tras europejskich, w tym Polska do Niemiec, UK do Francji i więcej.',

    // Why Choose
    'why.title': 'Dlaczego wybrać Euro Pallet Network',
    'why.online.title': 'Wycena i rezerwacja online',
    'why.online.desc': 'Natychmiastowe stawki i rezerwacja dla transgranicznych dostaw palet - coś, co oferuje bardzo niewiele firm',
    'why.pallet.title': 'Specjalista od palet',
    'why.pallet.desc': 'Specjalizujemy się w transporcie palet, a nie tylko pełnych ładunków ciężarowych lub kontenerów',
    'why.transparent.title': 'Przejrzyste ceny',
    'why.transparent.desc': 'Jasne, wstępne ceny bez ukrytych opłat czy niespodzianek',
    'why.network.title': 'Sieć europejska',
    'why.network.desc': 'Połączone magazyny na kluczowych rynkach europejskich dla efektywnego transportu towarów',

    // CTA
    'cta.member.title': 'Gotowy do wysyłki palet?',
    'cta.member.desc': 'Uzyskaj natychmiastowe wyceny i zarezerwuj transgraniczną dostawę palet online',
    'cta.member.button': 'Rozpocznij',
    'cta.quote.title': 'Potrzebujesz indywidualnej wyceny?',
    'cta.quote.desc': 'W przypadku dużych przesyłek lub niestandardowych wymagań nasz zespół jest tutaj, aby pomóc',
    'cta.quote.button': 'Skontaktuj się',

    // Quote Form
    'form.title': 'Uzyskaj natychmiastową wycenę',
    'form.subtitle': 'Wprowadź szczegóły przesyłki dla przejrzystych cen',
    'form.pickup': 'Kod pocztowy odbioru',
    'form.delivery': 'Kod pocztowy dostawy',
    'form.pallets': 'Liczba palet',
    'form.weight': 'Waga na paletę (kg)',
    'form.length': 'Długość (cm)',
    'form.width': 'Szerokość (cm)',
    'form.height': 'Wysokość (cm)',
    'form.submit': 'Oblicz cenę',

    // Footer
    'footer.about': 'O nas',
    'footer.about-text': 'Euro Pallet Network to usługa online do rezerwacji i transportu palet przez granice europejskie z natychmiastowymi wycenami i przejrzystymi cenami.',
    'footer.services': 'Usługi',
    'footer.resources': 'Zasoby',
    'footer.contact': 'Kontakt',
    'footer.rights': 'Wszelkie prawa zastrzeżone.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
