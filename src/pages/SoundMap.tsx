import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Volume2, MapPin, Play, Pause, ChevronRight, Sparkles, Globe } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const sounds = [
    { id: 'punjab', state: 'Punjab', title: 'The Dhol & Tumbi', type: 'Folk Instrument', description: 'Energetic, loud, and quintessentially Punjabi. Hear the backbone of Bhangra.', icon: <Music /> },
    { id: 'kerala', state: 'Kerala', title: 'Chenda Melam', type: 'Temple Percussion', description: 'Thunderous drum ensembles that define the grand festivals of Kerala temples.', icon: <Volume2 /> },
    { id: 'bengal', state: 'West Bengal', title: 'Baul Sangeet', type: 'Spiritual Folk', description: 'The philosophical and wandering soul of Bengal expressed through the Ektara.', icon: <Music /> },
    { id: 'raj', state: 'Rajasthan', title: 'Kamaicha', type: 'Desert Strings', description: 'Hauntingly beautiful string music that echoes across the Thar Desert dunes.', icon: <Volume2 /> }
];

const SoundMap = () => {
    const [activeSound, setActiveSound] = useState<any>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white flex flex-col font-sans text-left">
            <Navbar />
            
            <main className="flex-grow py-32 px-6 max-w-7xl mx-auto w-full space-y-32">
                
                {/* Header */}
                <div className="text-center space-y-8 relative">
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 mb-8 text-[10px] font-black tracking-[0.4em] uppercase"
                    >
                        <Volume2 size={14} /> The Sound Map of India
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-7xl md:text-9xl font-serif font-black mb-10 leading-tight"
                    >
                         Hear <br /> The <span className="text-indigo-400 italic">Vibration</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-400 max-w-2xl mx-auto italic leading-relaxed"
                    >
                        "Close your eyes. Every corner of Bharat has a frequency, a melody, and a story told through sound."
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                    
                    {/* Map Simulation */}
                    <div className="lg:col-span-12 flex flex-col items-center">
                         <div className="relative w-full max-w-5xl aspect-[16/9] bg-white/5 rounded-[4rem] border border-white/10 overflow-hidden group shadow-[0_0_100px_rgba(129,140,248,0.1)]">
                            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524443169398-9aa1ceab67d5?auto=format&fit=crop&q=80')] bg-cover grayscale active:grayscale-0 transition-all duration-1000"></div>
                            
                            {/* Interactive Pins */}
                            {sounds.map((s, i) => (
                                <motion.div 
                                    key={s.id}
                                    initial={{ scale: 0 }} 
                                    animate={{ 
                                        scale: activeSound?.id === s.id ? 1.4 : 1,
                                        boxShadow: activeSound?.id === s.id ? "0 0 40px rgba(129, 140, 248, 0.6)" : "0 0 0px rgba(0,0,0,0)"
                                    }} 
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className={`absolute cursor-pointer p-6 rounded-full backdrop-blur-3xl border-2 border-indigo-400/80 z-20 transition-all ${activeSound?.id === s.id ? 'bg-indigo-400 text-navy' : 'bg-white/10 text-white hover:bg-indigo-400/20'}`}
                                    style={{ 
                                        top: `${25 + (i * 15)}%`, 
                                        left: `${35 + (i * 12)}%` 
                                    }}
                                    onClick={() => { setActiveSound(s); setIsPlaying(true); }}
                                >
                                    <MapPin size={36} className={activeSound?.id === s.id ? "animate-bounce" : ""} />
                                    <div className="absolute -inset-6 bg-indigo-400/30 rounded-full animate-ping -z-10"></div>
                                    <div className="absolute -inset-12 bg-indigo-400/10 rounded-full animate-pulse -z-20"></div>
                                </motion.div>
                            ))}

                            <div className="absolute bottom-12 right-12 text-right space-y-4 opacity-40 group-hover:opacity-100 transition-all">
                                <div className="flex items-center gap-4 justify-end">
                                    <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400">Interactive Map Live</p>
                                </div>
                                <p className="text-sm font-bold max-w-xs ml-auto italic">Explore regional frequencies by interacting with the map anchors.</p>
                            </div>
                         </div>
                    </div>

                </div>

                {/* Audio Player */}
                <AnimatePresence>
                    {activeSound && (
                        <motion.div 
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 100, opacity: 0 }}
                            className="bg-[#121214]/90 p-10 md:p-14 rounded-[4rem] border border-white/10 shadow-3xl flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto w-full sticky bottom-10 z-50 backdrop-blur-3xl"
                        >
                            <div className="w-28 h-28 bg-white/5 rounded-[2.5rem] flex items-center justify-center text-indigo-400 shrink-0 border border-white/5 relative overflow-hidden">
                                <motion.div 
                                    animate={isPlaying ? { scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] } : {}} 
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    className="relative z-10"
                                >
                                    {activeSound.icon}
                                </motion.div>
                                <div className="absolute inset-0 bg-indigo-500/10 animate-pulse"></div>
                            </div>
                            
                            <div className="flex-grow space-y-4 text-center md:text-left">
                                <div className="flex items-center justify-center md:justify-start gap-4">
                                     <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">{activeSound.state}</span>
                                     <span className="h-px w-10 bg-white/10"></span>
                                     <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{activeSound.type}</span>
                                </div>
                                <h3 className="text-4xl font-serif font-black">{activeSound.title}</h3>
                                <p className="text-md text-gray-400 italic max-w-xl">"{activeSound.description}"</p>
                            </div>

                            <div className="flex items-center gap-8">
                                <button 
                                    onClick={() => setIsPlaying(!isPlaying)}
                                    className="w-24 h-24 bg-indigo-400 text-navy rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-indigo-400/20"
                                >
                                    {isPlaying ? <Pause size={40} /> : <Play size={40} />}
                                </button>
                                <button 
                                    onClick={() => setActiveSound(null)}
                                    className="p-5 border border-white/10 rounded-full text-gray-500 hover:text-white transition-all bg-white/5"
                                >
                                    <ChevronRight className="rotate-90" />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Additional Insight */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                     <div className="p-16 bg-[#121214] rounded-[4rem] border border-white/5 flex items-center gap-10 group overflow-hidden">
                        <div className="w-24 h-24 bg-indigo-500/10 text-indigo-400 rounded-[2rem] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <Sparkles size={36} />
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-2xl font-serif font-bold text-white">Audio Resolution</h4>
                            <p className="text-gray-500 text-sm italic leading-relaxed">"Studio-quality recordings of over 40+ authentic regional instruments mastered for immersive playback."</p>
                        </div>
                    </div>
                    <div className="p-16 bg-[#121214] rounded-[4rem] border border-white/5 flex items-center gap-10 group overflow-hidden">
                        <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <Globe size={36} />
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-2xl font-serif font-bold text-white">Global Acoustics</h4>
                            <p className="text-gray-500 text-sm italic leading-relaxed">"Compare the resonance of Indian Baul with acoustic folk traditions globally for a universal perspective."</p>
                        </div>
                    </div>
                </div>

            </main>

            <Footer />
        </div>
    );
};

export default SoundMap;
