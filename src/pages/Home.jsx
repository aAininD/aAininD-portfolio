
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

//  Sections 
import Hero from '../components/Home/Hero';
import FeaturedProjects from '../components/Home/Projects';
import Stats from  '../components/Home/Stats';
import Services from '../components/Home/Services';
import Reviews from '../components/Home/Reviews';
import Faqs from '../components/Home/Faqs';
import Cta from '../components/CtaFooter';

const Home = () => {
    return (
        <main className="bg-gradient-to-br from-[#F3EBC3] via-[#F8E8D0] to-[#E0457B]/20">
            <Hero />
            {/* <Projects /> */}
            {/* <Stats /> */}
            <Services />
            {/* <Reviews /> */}
            {/* <Faqs /> */}
            <Cta />
        </main>
    );
};

export default Home;
