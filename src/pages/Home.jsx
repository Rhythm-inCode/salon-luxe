import Layout from "../layout/Layout";
import Hero from "../components/Hero";
import ServicesPreview from "../components/ServicesPreview";
import GalleryPreview from "../components/GalleryPreview";
import Testimonials from "../components/Testimonials";
import FinalCTA from "../components/FinalCTA";
import WhyChooseUs from "../components/WhyChooseUs";
import { useEffect } from "react";

export default function Home() {
    useEffect(() => {
    document.title = "Salon Luxe | Home";
    }, []);
  return (
    <Layout>
        <Hero />
        <ServicesPreview />
        <WhyChooseUs />
        <GalleryPreview />
        <Testimonials />
        <FinalCTA />
    </Layout>
  );
}