import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Utensils, Sunrise, Sunset, Coffee, MapPin, X, ArrowRight, Sparkles } from 'lucide-react';

interface SimulationStep {
    id: string;
    title: string;
    description: string;
    options: {
        label: string;
        result: string;
        xp: number;
        nextId?: string;
    }[];
    icon: React.ReactNode;
    image: string;
}

const simulationData: Record<string, SimulationStep[]> = {
    kerala: [
        {
            id: 'start',
            title: 'Dawn in the Backwaters',
            description: 'You wake up at 5:30 AM to the sound of temple bells and water lapping against the shore. What is your first ritual?',
            options: [
                { label: 'Traditional Filter Coffee & Sadhya Prep', result: 'A perfect aromatic start! You help prepare the morning meal.', xp: 50, nextId: 'midday' },
                { label: 'Vedic Yoga by the Lake', result: 'Spiritually refreshed. You connect with the ancient traditions.', xp: 75, nextId: 'midday' }
            ],
            icon: <Sunrise className="text-saffron" />,
            image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80'
        },
        {
            id: 'midday',
            title: 'Art of Weaving',
            description: 'The sun is high. You visit a local coir weaving center. Do you try weaving or learn about the spice trade?',
            options: [
                { label: 'Try the Loom', result: 'It’s harder than it looks! You gain respect for the local artisans.', xp: 100, nextId: 'end' },
                { label: 'Visit the Spice Plantation', result: 'You learn to identify Cardamom and Black Pepper in the wild.', xp: 80, nextId: 'end' }
            ],
            icon: <Utensils className="text-emerald" />,
            image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80'
        },
        {
            id: 'end',
            title: 'Kathakali Night',
            description: 'The day ends with a mesmerizing Kathakali performance. You reflect on the rich heritage of God’s Own Country.',
            options: [
                { label: 'Finish Simulation', result: 'Day Complete! You lived a day in Kerala.', xp: 150 }
            ],
            icon: <Moon className="text-indigo-400" />,
            image: 'https://images.unsplash.com/photo-1544735599-43666f916b9d?auto=format&fit=crop&q=80'
        }
    ]
};

const LiveADay = ({ region = 'kerala', onClose }: { region?: string, onClose: () => void }) => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [totalXP, setTotalXP] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    
    const steps = simulationData[region] || simulationData['kerala'];
    const currentStep = steps[currentStepIndex];

    const handleChoice = (option: any) => {
        setTotalXP(prev => prev + option.xp);
        if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
        >
            <div className="max-w-4xl w-full bg-white rounded-[3rem] overflow-hidden shadow-2xl relative">
                <button 
                    onClick={onClose} 
                    className="absolute top-6 right-6 z-50 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="flex flex-col md:flex-row h-full min-h-[600px]">
                    {/* Visual Side */}
                    <div className="flex-1 relative overflow-hidden group">
                        <AnimatePresence mode="wait">
                            <motion.img 
                                key={currentStepIndex}
                                initial={{ scale: 1.2, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 1.1, opacity: 0 }}
                                transition={{ duration: 0.8 }}
                                src={currentStep.image}
                                className="w-full h-full object-cover"
                                alt={currentStep.title}
                            />
                        </AnimatePresence>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <div className="absolute bottom-8 left-8 text-white">
                            <div className="flex items-center gap-3 mb-2">
                                <MapPin size={20} className="text-saffron" />
                                <span className="text-xs font-bold uppercase tracking-widest">{region}</span>
                            </div>
                            <h2 className="text-4xl font-serif font-bold">Bharat <span className="italic text-saffron">Sim</span></h2>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            {!isFinished ? (
                                <motion.div 
                                    key={currentStep.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <div className="w-16 h-16 rounded-[1.5rem] bg-stone-50 border border-stone-200 flex items-center justify-center text-navy shadow-sm">
                                        {currentStep.icon}
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-3xl font-serif font-bold text-navy leading-tight">{currentStep.title}</h3>
                                        <p className="text-gray-500 text-lg leading-relaxed">{currentStep.description}</p>
                                    </div>

                                    <div className="space-y-3">
                                        {currentStep.options.map((opt, i) => (
                                            <button 
                                                key={i}
                                                onClick={() => handleChoice(opt)}
                                                className="w-full group p-5 bg-white border border-stone-200 rounded-2xl flex items-center justify-between hover:border-saffron hover:bg-saffron/5 transition-all text-left shadow-sm active:scale-98"
                                            >
                                                <div className="space-y-1">
                                                    <span className="text-sm font-bold text-navy group-hover:text-saffron">{opt.label}</span>
                                                    <div className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">+{opt.xp} XP Points</div>
                                                </div>
                                                <ArrowRight size={20} className="text-stone-300 group-hover:text-saffron transition-transform group-hover:translate-x-1" />
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center space-y-8"
                                >
                                    <div className="w-24 h-24 mx-auto rounded-full bg-saffron flex items-center justify-center text-white shadow-[0_0_40px_rgba(249,115,22,0.4)]">
                                        <Sparkles size={48} className="animate-pulse" />
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-4xl font-serif font-bold text-navy">Day Complete!</h3>
                                        <p className="text-gray-500">You earned a total of <span className="text-navy font-bold">{totalXP} XP</span> and deeply connected with the heritage of {region}.</p>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <button 
                                            onClick={onClose}
                                            className="px-10 py-5 bg-navy text-white rounded-2xl font-black text-lg transition-all shadow-xl hover:scale-105 active:scale-95"
                                        >
                                            Collect XP & Finish
                                        </button>
                                        <button className="text-stone-400 text-sm font-bold hover:text-navy transition-colors">Experience Another Region</button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Progress Indicator */}
                        {!isFinished && (
                            <div className="mt-12 flex gap-2">
                                {steps.map((_, i) => (
                                    <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= currentStepIndex ? 'bg-saffron' : 'bg-stone-100'}`} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default LiveADay;
