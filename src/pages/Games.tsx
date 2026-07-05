import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Clock, Map, Dna, Zap, Star, Shield, Lock, Compass, Smile, Music, 
    MessageSquare, Globe, Brain, Sparkles, Scroll, ArrowRight, Trophy
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const expeditions = [
    {
        id: 'dna',
        title: "Cultural DNA Engine",
        description: "Discover your ancestral mix (e.g. 60% Rajasthani, 30% Tamil) through a deep personality dive.",
        icon: Dna,
        category: "Identity",
        link: "/dna",
        xp: 500,
        unlocked: true,
        stats: "15.4k Users Tested"
    },
    {
        id: 'time-travel',
        title: "Time-Travel Mode",
        description: "Explore Delhi in the Mughal Era or Hampi during the Vijayanagara Empire with AI simulations.",
        icon: Clock,
        category: "Temporal",
        link: "/time-travel",
        xp: 1200,
        unlocked: true,
        stats: "AI Powered"
    },
    {
        id: 'simulation',
        title: "Live a Day as...",
        description: "Step into the shoes of a Punjabi farmer or a Kerala villagers in this interactive story.",
        icon: Zap,
        category: "Simulation",
        link: "/simulation",
        xp: 800,
        unlocked: true,
        stats: "Interactive Narrative"
    },
    {
        id: 'sound-map',
        title: "Sound of India Map",
        description: "An interactive audio map. Click a state to hear regional folk music and street sounds.",
        icon: Music,
        category: "Audio-Visual",
        link: "/sound-map",
        xp: 400,
        unlocked: true,
        stats: "Immersive Audio"
    },
    {
        id: 'emotion',
        title: "Emotion Exploration",
        description: "Feeling adventurous or peaceful? Let your mood guide your next cultural destination.",
        icon: Smile,
        category: "Experience",
        link: "/emotion-explore",
        xp: 300,
        unlocked: true,
        stats: "Rare Interface"
    }
];

const lockedQuests = [
    { id: 'remix', title: "Culture Remix Generator", icon: Zap, category: "Creative", link: "#", xp: 1500, requirement: "Level 5 Required" },
    { id: 'debate', title: "AI Debate Mode", icon: MessageSquare, category: "Logic", link: "#", xp: 1000, requirement: "Level 3 Required" },
    { id: 'avatar', title: "Digital Avatar Identity", icon: Shield, category: "Social", link: "#", xp: 2000, requirement: "Level 10 Required" },
    { id: 'world', title: "India vs World", icon: Globe, category: "Global", link: "#", xp: 900, requirement: "Level 4 Required" },
    { id: 'puzzle', title: "Cultural Puzzle Engine", icon: Brain, category: "Puzzle", link: "#", xp: 600, requirement: "Level 12 Required" },
    { id: 'evolution', title: "Evolution Visualizer", icon: Sparkles, category: "History", link: "#", xp: 1800, requirement: "Level 7 Required" },
    { id: 'challenge', title: "Recreate This Culture", icon: Trophy, category: "Social", link: "#", xp: 2500, requirement: "Level 15 Required" },
    { id: 'narrative', title: "Storytelling Mode", icon: Scroll, category: "Education", link: "#", xp: 700, requirement: "Level 3 Required" },
    { id: 'quest', title: "The Great Quest", icon: Map, category: "Adventure", link: "#", xp: 5000, requirement: "Level 20 Required" },
    { id: 'hidden-explorer', title: "Hidden Explorer", icon: Compass, category: "Discovery", link: "#", xp: 1100, requirement: "Level 6 Required" }
];

const Games = () => {
    const [xp] = useState(1250);
    const [level] = useState(2);

    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white flex flex-col font-sans text-left">
            <Navbar />
            
            {/* XP Sidebar / Header */}
            <div className="bg-[#121214] border-b border-white/5 py-4 px-6 sticky top-20 z-40 backdrop-blur-xl bg-opacity-80">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                             <div className="w-10 h-10 bg-saffron rounded-xl flex items-center justify-center text-navy font-black shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                                {level}
                             </div>
                             <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Level</p>
                                <p className="text-xs font-bold text-saffron">Novice Explorer</p>
                             </div>
                        </div>
                        <div className="h-8 w-px bg-white/10 hidden md:block"></div>
                        <div className="hidden md:flex items-center gap-4">
                            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">XP Progress</span>
                            <div className="w-64 h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: '45%' }}
                                    className="h-full bg-gradient-to-r from-saffron to-orange-600 shadow-[0_0_10px_rgba(249,115,22,0.6)]"
                                />
                            </div>
                            <span className="text-xs font-black text-saffron">{xp} / 3000</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            {[1,2,3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#121214] bg-navy flex items-center justify-center">
                                    <Trophy size={14} className="text-saffron" />
                                </div>
                            ))}
                        </div>
                        <span className="text-[10px] font-black uppercase text-gray-500">Badges Earned</span>
                    </div>
                </div>
            </div>

            <main className="flex-grow py-32 px-6 max-w-7xl mx-auto w-full space-y-32">
                
                {/* Hero Section */}
                <div className="text-center relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-saffron/10 rounded-full blur-[100px] pointer-events-none"></div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-saffron mb-8 text-[10px] font-black tracking-[0.4em] uppercase"
                    >
                        <Zap size={14} /> The Cultural Expedition Hub
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-7xl md:text-9xl font-serif font-black mb-10 leading-tight"
                    >
                         Experience <br />
                         The <span className="text-saffron italic">Soul</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed italic"
                    >
                        "India is not just a destination, it's a feeling. Move beyond information into pure cultural immersion."
                    </motion.p>
                </div>

                {/* Primary Expeditions */}
                <div className="space-y-12">
                    <div className="flex items-center justify-between">
                        <h2 className="text-3xl font-serif font-bold flex items-center gap-4">
                            <Compass className="text-saffron" /> Active Expeditions
                        </h2>
                        <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Available to Play</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {expeditions.map((quest) => (
                            <Link to={quest.link} key={quest.id}>
                                <motion.div
                                    whileHover={{ y: -10, borderColor: 'rgba(249,115,22,0.4)' }}
                                    className="bg-[#121214] p-10 rounded-[3rem] border border-white/5 h-full flex flex-col group transition-all duration-500 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <quest.icon size={120} />
                                    </div>
                                    
                                    <div className="mb-10 flex justify-between items-start relative z-10">
                                        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-saffron group-hover:bg-saffron group-hover:text-navy transition-all duration-500">
                                            <quest.icon size={28} />
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] font-black uppercase text-saffron tracking-widest">{quest.xp} XP</p>
                                            <p className="text-[8px] text-gray-500 font-bold uppercase">{quest.stats}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 relative z-10">
                                        <h3 className="text-2xl font-serif font-black">{quest.title}</h3>
                                        <p className="text-sm text-gray-400 leading-relaxed font-medium line-clamp-3 italic opacity-80 group-hover:opacity-100 transition-opacity">
                                            "{quest.description}"
                                        </p>
                                    </div>

                                    <div className="mt-auto pt-10 flex items-center justify-between relative z-10">
                                        <span className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em]">{quest.category} Mode</span>
                                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-navy transition-all">
                                            <ArrowRight size={18} />
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Locked Quests */}
                <div className="space-y-12">
                    <div className="flex items-center justify-between">
                         <h2 className="text-3xl font-serif font-bold flex items-center gap-4 text-gray-500">
                            <Lock size={24} /> Locked Adventures
                        </h2>
                        <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Unlock through exploration</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                        {lockedQuests.map((quest) => (
                            <div 
                                key={quest.id}
                                className="bg-[#121214]/40 p-8 rounded-[2.5rem] border border-white/5 opacity-40 grayscale flex flex-col items-center text-center gap-6 relative"
                            >
                                <div className="p-4 bg-white/5 rounded-2xl text-gray-500">
                                    <quest.icon size={24} />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-sm font-black uppercase tracking-tight">{quest.title}</h4>
                                    <p className="text-[9px] font-bold text-saffron tracking-widest flex items-center justify-center gap-1">
                                        <Lock size={10} /> {quest.requirement}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <section className="bg-gradient-to-r from-navy to-black rounded-[4rem] p-12 md:p-32 text-center text-white relative overflow-hidden border border-white/5 shadow-3xl">
                     <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/10 rounded-full blur-[100px] pointer-events-none"></div>
                     <div className="relative z-10 max-w-3xl mx-auto space-y-12">
                        <Star className="mx-auto text-saffron animate-pulse" size={60} />
                        <h2 className="text-5xl md:text-7xl font-serif font-black leading-tight">Your <br /> Cultural Journey <br /> <span className="text-saffron italic">Has No End.</span></h2>
                        <p className="text-xl text-gray-400 font-light leading-relaxed">
                            Every click, every simulation, and every quest unlocks a deeper layer of Indian identity. Start your expedition today.
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center">
                             <button className="px-12 py-6 bg-saffron text-navy rounded-full font-black text-sm uppercase tracking-widest transition-all shadow-2xl hover:scale-105 active:scale-95">
                                Browse All Missions
                            </button>
                            <button className="px-12 py-6 border border-white/10 text-white rounded-full font-black text-sm uppercase tracking-widest transition-all hover:bg-white/5">
                                View Leaderboard
                            </button>
                        </div>
                     </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Games;
