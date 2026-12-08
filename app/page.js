import Hero from '@/components/home/Hero';
import Promo from '@/components/home/Promo';
import TrackMarquee from '@/components/home/TrackMarquee';
import Tracks from '@/components/home/Tracks';
import LeaveWith from '@/components/home/LeaveWith';
import Why from '@/components/home/Why';
import Impact from '@/components/home/Impact';
import Journey from '@/components/home/Journey';
import Opportunity from '@/components/home/Opportunity';
import Voices from '@/components/home/Voices';
import Partner from '@/components/home/Partner';
import Faq from '@/components/home/Faq';
import Gallery from '@/components/home/Gallery';
import FinalCta from '@/components/home/FinalCta';

export default function Home() {
  return (
    <>
      <span id="top" />
      <Hero />
      <Promo />
      <TrackMarquee />
      <Tracks />
      <LeaveWith />
      <Why />
      <Impact />
      <Journey />
      <Opportunity />
      <Voices />
      <Partner />
      <Faq />
      <Gallery />
      <FinalCta />
    </>
  );
}
