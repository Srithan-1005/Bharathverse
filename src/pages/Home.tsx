import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ExploreSection from '../components/home/ExploreSection';
import IndiaMap from '../components/map/IndiaMap';
import TravelPlanner from '../components/home/TravelPlanner';

const Home = () => {
    const container = useRef<HTMLDivElement>(null);
    const heroImageRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.to(heroImageRef.current, {
            yPercent: -10,
            ease: "none",
            scrollTrigger: {
                trigger: container.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.from(".animate-item", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });
    }, { scope: container });

    return (
        <div className="min-h-screen flex flex-col" ref={container}>
            <Navbar />

            {/* Pervasive Background */}
            <div className="fixed inset-0 z-[-1] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50/60 via-white/40 to-green-50/60 backdrop-blur-[1px] z-10"></div>
                <div
                    ref={heroImageRef}
                    className="absolute top-0 left-0 w-full h-[120%] bg-[url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-40 shadow-inner"
                ></div>
            </div>

            <main className="relative flex-grow">
                {/* Hero Section */}
                <section className="relative h-[95vh] flex items-center justify-center text-center px-4 overflow-hidden bg-transparent">
                    {/* Hero local overlays removed to allow global background through */}

                    <div className="relative z-20 max-w-5xl mx-auto space-y-8">
                        <div className="animate-item inline-block px-4 py-1.5 rounded-full bg-saffron/10 border border-saffron/20 text-saffron text-sm font-semibold tracking-wider mb-4 uppercase">
                            Namaste & Welcome
                        </div>

                        <h1 className="animate-item text-6xl md:text-8xl font-serif font-bold text-navy leading-tight">
                            Bharat <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-pink-600 to-navy">Verse</span>
                        </h1>

                        <p className="animate-item text-xl md:text-3xl text-gray-700 max-w-3xl mx-auto font-light leading-relaxed">
                            A digital odyssey through the <span className="font-serif italic text-emerald-dark">Soul of India</span>.
                            Explore heritage, celebrate culture, and experience unity.
                        </p>

                        <div className="animate-item flex flex-col sm:flex-row gap-6 justify-center mt-10">
                            <button
                                onClick={() => document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className="group relative px-10 py-4 bg-saffron hover:bg-saffron-dark text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Explore India <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            </button>

                            <button
                                className="px-10 py-4 bg-white/80 backdrop-blur border-2 border-navy text-navy rounded-full text-lg font-bold hover:bg-navy hover:text-white transition-all duration-300 shadow-md"
                            >
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-30"
                        onClick={() => document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })}>
                        <svg className="w-8 h-8 text-navy/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </section>

                <ExploreSection />

                <IndiaMap />
                <TravelPlanner />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
