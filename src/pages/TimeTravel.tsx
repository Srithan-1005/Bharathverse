import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Landmark, Sparkles, ChevronLeft, ChevronRight, History } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const eras = [
    {
        id: 'ancient',
        title: "Ancient Tamilakam",
        year: "300 BCE - 300 CE",
        description: "The era of the Sangam literature, flourishing trade with Rome, and grand Chola maritime traditions.",
        visual: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80",
        stats: { prosperity: "High", expansion: "Maritime", art: "Sangam Poetry" }
    },
    {
        id: 'medieval',
        title: "Vijayanagara Hampi",
        year: "14th - 16th Century",
        description: "The 'City of Victory' where gold was sold on streets and Vitthala temple stones played music.",
        visual: "https://images.unsplash.com/photo-1600100397561-433ff4b5bf1c?auto=format&fit=crop&q=80",
        stats: { prosperity: "Legendary", expansion: "Southern India", art: "Stone Architecture" }
    },
    {
        id: 'mughal',
        title: "Mughal Shahjahanabad",
        year: "17th Century",
        description: "The zenith of Indo-Islamic architecture, Red Fort, and the rise of Ghalib's poetic Delhi.",
        visual: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?auto=format&fit=crop&q=80",
        stats: { prosperity: "Global Peak", expansion: "Pan-India", art: "Indo-Saracenic" }
    }
];

const TimeTravel = () => {
    const [currentEraIndex, setCurrentEraIndex] = useState(1);
    const era = eras[currentEraIndex];

    const nextEra = () => {
        setCurrentEraIndex((prev) => (prev + 1) % eras.length);
    };

    const prevEra = () => {
        setCurrentEraIndex((prev) => (prev - 1 + eras.length) % eras.length);
    };

    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white flex flex-col font-sans text-left">
            <Navbar />
            
            <main className="flex-grow py-32 px-6 max-w-7xl mx-auto w-full space-y-24">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-saffron text-[10px] font-black uppercase tracking-[0.2em]">
                            <History size={14} /> Temporal Expedition Mode
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif font-black leading-tight">
                            Through <br /> The <span className="text-saffron italic">Eras</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-6 p-4 bg-white/5 rounded-[2rem] border border-white/5 backdrop-blur-xl">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Active Era</p>
                            <p className="text-xl font-black text-saffron tracking-tight">{era.year}</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                            <Clock size={24} />
                        </div>
                    </div>
                </div>

                {/* Main Simulator Card */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-saffron/20 blur-[120px] rounded-full -z-10 group-hover:scale-110 transition-transform"></div>
                    
                    <div className="bg-[#121214] rounded-[4rem] overflow-hidden border border-white/10 shadow-3xl flex flex-col lg:flex-row min-h-[600px]">
                        
                        {/* Visual Section */}
                        <div className="lg:w-1/2 relative overflow-hidden h-96 lg:h-auto">
                            <AnimatePresence mode="wait">
                                <motion.img 
                                    key={era.id}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.1 }}
                                    transition={{ duration: 0.8 }}
                                    src={era.visual} 
                                    className="absolute inset-0 w-full h-full object-cover"
                                    alt={era.title}
                                />
                            </AnimatePresence>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent"></div>
                            <div className="absolute bottom-12 left-12 flex gap-4">
                                <div className="px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black uppercase tracking-widest">AI Simulated Visual</div>
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-between space-y-12 bg-black/40">
                            <div className="space-y-8">
                                <AnimatePresence mode="wait">
                                    <motion.div 
                                        key={era.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                                        className="space-y-4"
                                    >
                                        <h2 className="text-4xl md:text-6xl font-serif font-black">{era.title}</h2>
                                        <p className="text-xl text-gray-400 font-light leading-relaxed italic border-l-2 border-saffron pl-10 ml-2">
                                            "{era.description}"
                                        </p>
                                    </motion.div>
                                </AnimatePresence>

                                <div className="grid grid-cols-3 gap-4 pt-10">
                                    {Object.entries(era.stats).map(([k, v]) => (
                                        <div key={k} className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                                            <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{k}</p>
                                            <p className="text-xs font-bold text-saffron">{v}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between items-center bg-white/5 p-8 rounded-[3rem] border border-white/5">
                                <button 
                                    onClick={(e) => { e.preventDefault(); prevEra(); }} 
                                    className="p-4 hover:bg-white hover:text-navy rounded-full transition-all border border-white/10 relative z-50 cursor-pointer"
                                >
                                    <ChevronLeft />
                                </button>
                                <div className="flex gap-3">
                                    {eras.map((_, i) => (
                                        <button 
                                            key={i} 
                                            onClick={() => setCurrentEraIndex(i)}
                                            className={`h-2 rounded-full transition-all cursor-pointer ${i === currentEraIndex ? 'w-12 bg-saffron shadow-[0_0_10px_rgba(249,115,22,0.6)]' : 'w-2 bg-white/20'}`}
                                        />
                                    ))}
                                </div>
                                <button 
                                    onClick={(e) => { e.preventDefault(); nextEra(); }} 
                                    className="p-4 hover:bg-white hover:text-navy rounded-full transition-all border border-white/10 relative z-50 cursor-pointer"
                                >
                                    <ChevronRight />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Insight Bar */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="p-12 md:p-16 bg-[#121214] rounded-[4rem] border border-white/5 flex items-center gap-10">
                        <div className="w-20 h-20 bg-saffron/10 text-saffron rounded-full flex items-center justify-center shrink-0 shadow-inner">
                            <Landmark size={32} />
                        </div>
                        <div className="space-y-2">
                             <h4 className="text-xl font-serif font-bold text-white">Interactive Flow Map</h4>
                            <p className="text-gray-500 text-sm italic">"See how borders shifted and trade routes evolved in this era."</p>
                        </div>
                    </div>
                    <div className="p-12 md:p-16 bg-[#121214] rounded-[4rem] border border-white/5 flex items-center gap-10">
                        <div className="w-20 h-20 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center shrink-0">
                            <Sparkles size={32} />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-xl font-serif font-bold text-white">AI Historical Oracle</h4>
                            <p className="text-gray-500 text-sm italic">"Ask questions about the society, laws, and dreams of {era.year}."</p>
                        </div>
                    </div>
                </div>

            </main>

            <Footer />
        </div>
    );
};

export default TimeTravel;
