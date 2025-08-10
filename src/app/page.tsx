import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import LeverageSimulator from '@/components/LeverageSimulator';
import RiskControlSection from '@/components/RiskControlSection';
import DashboardPreview from '@/components/DashboardPreview';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <LeverageSimulator />
      <RiskControlSection />
      <DashboardPreview />
      <Footer />
    </main>
  );
}