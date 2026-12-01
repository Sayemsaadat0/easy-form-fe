import Faq from './Faq';
import Features from './Features';
import HeroSection from './HeroSection';
import HowItWorks from './HowItWorks';
import IntroBand from './IntroBand';
import Overview from './Overview';
import Subscription from './Subscription';
import Templates from './Templates';
import Testimonials from './Testimonials';

export default function HomeContainer() {
  return (
    <>
      <HeroSection />
      <IntroBand />
      <Overview />
      <Testimonials />
      <Features />
      <Templates />
      <HowItWorks />
      <Subscription />
      <Faq />
    </>
  );
}
