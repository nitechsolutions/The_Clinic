import About from "@/components/sections/About";
import Appointment from "@/components/sections/Appointment";
import Hero from "@/components/sections/Hero";
import LocationSection from "@/components/sections/Location";
import Pathology from "@/components/sections/Pathology";
import Pharmacy from "@/components/sections/Pharmacy";
import Services from "@/components/sections/Services";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import Timings from "@/components/sections/Timings";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Satya Clinic | Dr. Gajendra Sahu</title>
        <meta
          name="description"
          content="Trusted family healthcare clinic with pathology and pharmacy services."
        />
      </Head>

      <main>
        <Hero />
         <About />
        <Services />
        <Team />
        {/* <Doctor /> */}
        <Pharmacy />
        <Pathology />
        <Timings />
        <Testimonials />
        
        <Appointment />
        <LocationSection />
        {/* <MapSection /> */}
      </main>

    </>
  );
}
