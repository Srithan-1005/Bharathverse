import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Sun, Sunrise, Sunset, Moon, Play, ArrowRight, Sparkles, ChevronLeft, Volume2 } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const scenarios = [
    {
        id: 'punjabi-farmer',
        title: "A Day as a Punjabi Farmer",
        image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1600&q=80",
        stages: [
            { id: 'morning', title: 'The Crack of Dawn', icon: <Sunrise />, time: '5:00 AM', text: "The cold morning mist settles over the golden wheat fields. It's time to visit the well and start the motor.", choice: "How do you start your morning?", options: ["Sip hot lassi and prayer", "Check the tractor first"] },
            { id: 'afternoon', title: 'The Midday Heat', icon: <Sun />, time: '1:00 PM', text: "The sun is high. Your family brings fresh sarson-ka-saag and makki-di-roti to the fields.", choice: "What's the afternoon priority?", options: ["Gather under the Banyan tree", "Continue harvesting work"] },
            { id: 'evening', title: 'Barn Fire & Bhangra', icon: <Sunset />, time: '7:00 PM', text: "The harvest is done. The community gathers with 'Dhol' beats near the village center.", choice: "How do you end the day?", options: ["Join the folk dance", "Rest by the fire"] }
        ]
    },
    {
        id: 'kerala-villager',
        title: "A Day in a Kerala Backwater Village",
        image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1600&q=80",
        stages: [
            { id: 'morning', title: 'Mist on the Water', icon: <Sunrise />, time: '6:30 AM', text: "You wake to the sound of ripples. The boatman is calling out. Fresh fish is being unloaded.", choice: "Start your day by:", options: ["Visiting the local market", "Rowing the canoe alone"] },
            { id: 'afternoon', title: 'Spice Garden Shade', icon: <Sun />, time: '2:00 PM', text: "It's humid. You spend hours in the pepper and cardamom gardens with your grandparents.", choice: "Learn a skill:", options: ["The art of lace weaving", "Traditional Ayurvedic meal prep"] },
            { id: 'evening', title: 'Kathakali Shadows', icon: <Sunset />, time: '8:00 PM', text: "The oil lamps are lit. A performance of Kathakali is about to begin at the temple pond.", choice: "Final Choice:", options: ["Watch the performance", "Walk by the moonlit canal"] }
        ]
    }
];

const Simulation = () => {
    const [activeScenario, setActiveScenario] = useState<any>(null);
    const [currentStage, setCurrentStage] = useState(0);

    const selectScenario = (s: any) => {
        setActiveScenario(s);
        setCurrentStage(0);
    };

    const nextStage = () => {
        if (currentStage < activeScenario.stages.length - 1) {
            setCurrentStage(currentStage + 1);
        } else {
            setActiveScenario(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFCF8] flex flex-col font-sans">
            <Navbar />
            
            <main className="flex-grow py-32 px-6 max-w-7xl mx-auto w-full">
                {!activeScenario ? (
                    <div className="space-y-24">
                        <div className="text-center space-y-6">
                            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-navy/5 border border-navy/10 text-navy text-[10px] font-black uppercase tracking-[0.2em]">
                                <Zap size={14} className="text-saffron" /> Experiential Simulations
                            </div>
                            <h1 className="text-6xl md:text-8xl font-serif font-black text-navy leading-tight lowercase tracking-tighter">
                                Live <br /> A <span className="text-saffron italic">Day</span> As...
                            </h1>
                            <p className="text-xl text-gray-500 max-w-2xl mx-auto italic leading-relaxed">
                                "Culture is not something you read about; it's something you live, choices and all."
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {scenarios.map(s => (
                                <motion.div 
                                    key={s.id}
                                    whileHover={{ y: -10 }}
                                    onClick={() => selectScenario(s)}
                                    className="group cursor-pointer bg-white rounded-[4rem] overflow-hidden shadow-2xl border border-stone-100 flex flex-col h-full"
                                >
                                    <div className="h-96 relative">
                                        <img src={s.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={s.title} />
                                        <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/40 transition-colors"></div>
                                        <div className="absolute bottom-10 left-10 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 text-white flex items-center gap-4">
                                            <div className="w-12 h-12 bg-saffron rounded-2xl flex items-center justify-center text-navy font-black shadow-xl"><Play size={24} /></div>
                                            <span className="text-xs font-black uppercase tracking-widest">Start Journey</span>
                                        </div>
                                    </div>
                                    <div className="p-12 space-y-4">
                                        <h3 className="text-3xl font-serif font-bold text-navy group-hover:text-saffron transition-colors">{s.title}</h3>
                                        <p className="text-gray-500 font-medium italic opacity-80">Experience the traditions, the labor, and the joy of {s.id.split('-').join(' ')} life.</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={activeScenario.id + currentStage}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            className="max-w-5xl mx-auto bg-white rounded-[4rem] shadow-3xl border border-stone-50 overflow-hidden min-h-[700px] flex flex-col md:flex-row relative"
                        >
                             <button 
                                onClick={() => setActiveScenario(null)}
                                className="absolute top-8 left-8 z-50 p-3 bg-white/20 backdrop-blur rounded-full hover:bg-saffron transition-all"
                            >
                                <ChevronLeft size={24} />
                            </button>

                            <div className="md:w-1/2 relative min-h-[400px]">
                                <img src={activeScenario.image} className="absolute inset-0 w-full h-full object-cover" alt="Stage" />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
                                <div className="absolute top-10 right-10 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 text-white flex items-center gap-4">
                                    <span className="text-xs font-black tracking-widest">{activeScenario.stages[currentStage].time}</span>
                                    <div className="text-saffron">{activeScenario.stages[currentStage].icon}</div>
                                </div>
                                <div className="absolute bottom-10 left-10 space-y-2">
                                    <h4 className="text-3xl font-serif font-black text-white">{activeScenario.stages[currentStage].title}</h4>
                                    <p className="text-xs text-saffron font-bold uppercase tracking-[0.3em]">Module Active</p>
                                </div>
                            </div>

                            <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-between">
                                <div className="space-y-12">
                                    <div className="space-y-6">
                                        <p className="text-2xl text-navy font-bold leading-relaxed italic border-l-4 border-saffron pl-10 ml-2">
                                            "{activeScenario.stages[currentStage].text}"
                                        </p>
                                    </div>

                                    <div className="space-y-6">
                                        <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">A choice awaits you...</p>
                                        <div className="grid grid-cols-1 gap-4">
                                            {activeScenario.stages[currentStage].options.map((opt: string, i: number) => (
                                                <button 
                                                    key={i}
                                                    onClick={nextStage}
                                                    className="p-6 text-left bg-stone-50 border-2 border-transparent hover:border-saffron hover:bg-white rounded-3xl transition-all duration-500 font-bold text-gray-700 flex items-center justify-between group"
                                                >
                                                    {opt} <ArrowRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" size={20} />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="pt-10 flex items-center justify-between border-t border-stone-50">
                                    <div className="flex gap-1">
                                        {activeScenario.stages.map((_: any, i: number) => (
                                            <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentStage ? 'w-10 bg-saffron' : 'w-2 bg-gray-200'}`}></div>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-300 font-black text-[10px] uppercase tracking-widest">
                                        <Volume2 size={16} /> Ambient Audio On
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Simulation;
