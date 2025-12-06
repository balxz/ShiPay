import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Products from "@/components/Products";
import RatingForm from "@/components/RatingForm";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#050505] text-zinc-200 font-sans selection:bg-accent selection:text-white">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Features />
                <Products />
                <Gallery />
                <RatingForm />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default App;
