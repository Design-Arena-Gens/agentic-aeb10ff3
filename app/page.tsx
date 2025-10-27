import { HeroSection } from './components/HeroSection';
import { DestinationExplorer } from './components/DestinationExplorer';
import { InspirationGallery } from './components/InspirationGallery';
import { ItineraryBuilder } from './components/ItineraryBuilder';
import { NavBar } from './components/NavBar';
import { TravelTips } from './components/TravelTips';
import { Footer } from './components/Footer';

export default function HomePage() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <DestinationExplorer />
      <InspirationGallery />
      <div id="insider">
        <ItineraryBuilder />
        <TravelTips />
      </div>
      <Footer />
    </main>
  );
}
