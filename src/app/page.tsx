import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Academics from "@/components/Academics";
import Staff from "@/components/Staff";
import Admission from "@/components/Admission";
import Achievements from "@/components/Achievements";
import Testimonials from "@/components/Testimonials";
import EventsNews from "@/components/EventsNews";
import NoticeBoard from "@/components/NoticeBoard";
import Facilities from "@/components/Facilities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Gallery />
        <Academics />
        <Staff />
        <Admission />
        <Achievements />
        <Testimonials />
        <EventsNews />
        <NoticeBoard />
        <Facilities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
