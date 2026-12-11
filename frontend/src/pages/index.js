import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/sections/Hero';
import Models from '../components/sections/Models';
import Battery from '../components/sections/Battery';
import SmartTech from '../components/sections/SmartTech';
import Challenger from '../components/sections/Challenger';
import AppSlider from '../components/sections/AppSlider';
import GlobalMap from '../components/sections/GlobalMap';
import JoinFuture from '../components/sections/JoinFuture';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Models />
        <Battery />
        <SmartTech />
        <Challenger />
        <AppSlider />
        <GlobalMap />
        <JoinFuture />
      </main>
      <Footer />
    </>
  );
}
