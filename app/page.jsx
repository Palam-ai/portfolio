import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import { BookingProvider } from "@/components/Booking";
import {
  Hero, Mission, WhatIDo, Expertise, Work, Experience, Credentials, About, Footer,
} from "@/components/Sections";

export default function Page() {
  return (
    <BookingProvider>
      <Nav />
      <main>
        <Hero />
        <Mission />
        <WhatIDo />
        <Expertise />
        <Work />
        <Experience />
        <Credentials />
        <About />
        <Contact />
      </main>
      <Footer />
    </BookingProvider>
  );
}
