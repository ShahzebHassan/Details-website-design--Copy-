import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NetworkStats } from './components/NetworkStats';
import { HowItWorks } from './components/HowItWorks';
import { Services } from './components/Services';
import { Coverage } from './components/Coverage';
import { WhyChooseEPN } from './components/WhyChooseEPN';
import { NetworkMemberCTA, FinalQuoteCTA } from './components/CTASections';
import { QuoteForm } from './components/QuoteForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black">
        <Header />
        <Hero />
        <NetworkStats />
        <HowItWorks />
        <Services />
        <Coverage />
        <WhyChooseEPN />
        <NetworkMemberCTA />
        <FinalQuoteCTA />
        <QuoteForm />
        <Footer />
      </div>
    </LanguageProvider>
  );
}