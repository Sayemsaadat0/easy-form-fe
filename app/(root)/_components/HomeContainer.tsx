import About from './About';
import Faq from './Faq';
import HeroSection from './HeroSection';
import Overview from './Overview';
import Subscription from './Subscription';

export default function HomeContainer() {
  return (
    <>
      <HeroSection />
      <Overview />
      <About />
      <Subscription />
      <Faq />
    </>
  );
}
