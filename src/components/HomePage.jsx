import Hero from "./Hero";
import About from "./About";
import Navbar from "./NavBar";
import Footer from "./Footer";
import Features from "./Features";
import LiquidEther from "../assets/LiquidEther"

export default function HomePage() {


  
  const style = `
@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-scroll {
  display: flex;
  animation: scroll 20s linear infinite;
}
`;



  return (
    <>
      <div className="w-full min-h-screen bg-black relative ">

        <div className="fixed inset-0 z-0 w-full h-screen">
          <LiquidEther
            colors={['#5227FF', '#FF9FFC', '#B19EEF']}
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>


        <div className="inset-0 relative z-10 font-display text-white min-h-screen  pointer-events-none">
          <div className=" text-white">
            <style>{style}</style>
            <Navbar />
            <Hero />
            <Features />
            <About />
            <Footer />
          </div>
        </div>
       
      </div>

    </>
  );
}
