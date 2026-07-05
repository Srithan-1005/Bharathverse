import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smile, Zap, Sparkles, Compass, MapPin, Heart, Wind, Flame, Sun, CloudRain } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Link } from 'react-router-dom';

const moods = [
    { id: 'adventurous', title: 'I Feel Adventurous', icon: <Flame />, color: 'bg-orange-500', desc: 'Conquer heights, row through rapids, and explore the rugged wild.', recommendations: [
        { name: 'Leh, Ladakh', type: 'High Altitude Treks', image: 'https://images.unsplash.com/photo-154492412937-b28074a5d7da?auto=format&fit=crop&q=80' },
        { name: 'Rishikesh, Uttarakhand', type: 'Ganges Rafting', image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80' }
    ]},
    { id: 'peaceful', title: 'I Want Peace', icon: <Wind />, color: 'bg-blue-400', desc: 'Find silence in mountains, serenity in backwaters, and calm in temples.', recommendations: [
        { name: 'Alleppey, Kerala', type: 'Backwater Serenity', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80' },
        { name: 'Varanasi, UP', type: 'Spiritual Quiet', image: 'https://images.unsplash.com/photo-1561359313-0639acd44cb4?auto=format&fit=crop&q=80' }
    ]},
    { id: 'festive', title: 'I Want to Celebrate', icon: <Sun />, color: 'bg-saffron', desc: 'Colors, music, crowd, and the grand energy of Indian festivals.', recommendations: [
        { name: 'Hampi, Karnataka', type: 'Vijaya Utsav', image: 'https://images.unsplash.com/photo-1600100397561-433ff4b5bf1c?auto=format&fit=crop&q=80' },
        { name: 'Kolkata, WB', type: 'Durga Puja', image: 'https://images.unsplash.com/photo-1524443169398-9aa1ceab67d5?auto=format&fit=crop&q=80' }
    ]}
];

const EmotionExplore = () => {
    const [selectedMood, setSelectedMood] = useState<any>(null);

    return (
        <div className="min-h-screen bg-[#FDFCF8] flex flex-col font-sans">
            <Navbar />
            
            <main className="flex-grow py-32 px-6 max-w-7xl mx-auto w-full space-y-32">
                
                <div className="text-center space-y-8">
                    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-navy/5 border border-navy/10 text-navy text-[10px] font-black uppercase tracking-[0.2em]">
                        <Heart size={14} className="text-saffron" /> Emotion-Based Exploration
                    </div>
                    <h1 className="text-6xl md:text-8xl font-serif font-black text-navy leading-tight">
                        Navigate By <br /> Your <span className="text-saffron italic">Mood</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto italic leading-relaxed">
                        "Stop searching for places. Start searching for feelings. Where does your heart want to be today?"
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {moods.map((m) => (
                        <motion.div 
                            key={m.id}
                            whileHover={{ y: -10 }}
                            onClick={() => setSelectedMood(m)}
                            className={`p-16 rounded-[4rem] flex flex-col items-center text-center gap-8 cursor-pointer transition-all duration-500 border-2 ${selectedMood?.id === m.id ? 'border-saffron bg-white shadow-3xl scale-105' : 'border-stone-50 bg-stone-50/30'}`}
                        >
                            <div className={`w-20 h-20 ${m.color} text-white rounded-[2rem] flex items-center justify-center shadow-xl`}>
                                {m.icon}
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-2xl font-serif font-black text-navy">{m.title}</h3>
                                <p className="text-sm text-gray-500 italic leading-relaxed line-clamp-2">"{m.desc}"</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {selectedMood && (
                        <motion.div 
                            key={selectedMood.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 30 }}
                            className="space-y-12"
                        >
                            <div className="flex items-center justify-between border-b border-stone-100 pb-10">
                                <h4 className="text-3xl font-serif font-bold text-navy">Curated for your "{selectedMood.id}" soul</h4>
                                <span className="text-xs font-black text-saffron uppercase tracking-widest">Recommended States</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {selectedMood.recommendations.map((rec: any, i: number) => (
                                    <div key={i} className="group relative rounded-[4rem] overflow-hidden h-[500px] shadow-2xl">
                                        <img src={rec.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={rec.name} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                                        <div className="absolute bottom-12 left-12 space-y-4">
                                            <div className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-[10px] font-black uppercase tracking-widest border border-white/20">
                                                {rec.type}
                                            </div>
                                            <h5 className="text-5xl font-serif font-black text-white">{rec.name}</h5>
                                            <Link to="/map" className="flex items-center gap-3 text-saffron font-black text-xs uppercase tracking-widest hover:text-white transition-colors">
                                                Explore Heritage <Compass size={18} />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Footer Insight */}
                <div className="p-16 bg-navy rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
                        <Sparkles size={200} />
                    </div>
                    <div className="space-y-4 text-center md:text-left">
                        <h4 className="text-3xl font-serif font-bold text-saffron">Experience-First Mapping</h4>
                        <p className="text-lg text-blue-100/60 italic max-w-xl">
                            "We use cultural psychology to map your current mood to the emotional frequency of Indian destinations."
                        </p>
                    </div>
                    <button className="px-12 py-5 bg-white text-navy rounded-full font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-saffron hover:text-white transition-all whitespace-nowrap">
                        Complete Profile
                    </button>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default EmotionExplore;
