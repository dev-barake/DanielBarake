import { NavBar } from "@/layouts/NavBar";
import {Hero} from "@/sections/Hero";
import {About} from "@/sections/About";
import {Projects} from "@/sections/Projects";
import {Experience} from "@/sections/Experience";
import {Testimonials} from "@/sections/Testimonials";
import {Contact} from "@/sections/Contact";
import { Footer } from "@/layouts/Footer";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
  

  return (
    <div className="min-h-screen overflow-hidden">
      <NavBar/>

      <main>
        <Hero/>
        <About/>
        <Projects/>
        <Experience/>
        <Testimonials/>
        <Contact/>

      </main>
      <Footer/>
      <Analytics />
      <SpeedInsights />
    </div>
  );
  
  }

export default App
