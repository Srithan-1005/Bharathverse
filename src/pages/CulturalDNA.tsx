import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Sparkles, ArrowRight, RefreshCw, PieChart, MapPin, Dna as DnaIcon } from 'lucide-react';
import { db } from '../utils/api';
import { supabase } from '../lib/supabase';

interface DNAQuestion {
    id: number;
    text: string;
    options: {
        text: string;
        scores: Record<string, number>;
    }[];
}

const questions: DNAQuestion[] = [
    {
        id: 1,
        text: "It's a festive morning. What's the first scent that hits you?",
        options: [
            { text: "Jasmine and filter coffee", scores: { tamil: 40, keralite: 30, karnataka: 30 } },
            { text: "Saffron and rich desi ghee", scores: { punjabi: 40, rajasthani: 30, gujarati: 30 } },
            { text: "Mustard oil and fried fish", scores: { bengali: 50, odia: 30, assamese: 20 } },
            { text: "Fresh rain on red earth and spices", scores: { maharashtrian: 40, goan: 30, karnataka: 30 } }
        ]
    },
    {
        id: 2,
        text: "You are invited to a local dance. What's the rhythm?",
        options: [
            { text: "Energetic drum beats and loud cheers", scores: { punjabi: 50, maharashtrian: 30, rajasthani: 20 } },
            { text: "Graceful, fast footwork with bells", scores: { up: 40, bihari: 30, delhi: 30 } },
            { text: "Slow, rhythmic, storytelling movements", scores: { tamil: 30, keralite: 50, odia: 20 } },
            { text: "Circular, clapping, and folk melodies", scores: { gujarati: 50, rajasthani: 40, mp: 10 } }
        ]
    },
    {
        id: 3,
        text: "Walking through a local market, what treasure do you buy?",
        options: [
            { text: "Intricate silver and colorful fabric", scores: { rajasthani: 50, gujarati: 30, punjabi: 20 } },
            { text: "Heavy silk with golden borders", scores: { tamil: 50, karnataka: 30, ap: 20 } },
            { text: "Hand-painted clay or terracotta art", scores: { bengali: 40, bihari: 30, odia: 30 } },
            { text: "Warm pashmina or woolens", scores: { kashmiri: 60, himachali: 30, uttarakhand: 10 } }
        ]
    }
];

const CulturalDNA = () => {
    const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [compositeScores, setCompositeScores] = useState<Record<string, number>>({});
    const [percentages, setPercentages] = useState<{region: string, percent: number}[]>([]);

    const handleAnswer = (scores: Record<string, number>) => {
        const newScores = { ...compositeScores };
        Object.entries(scores).forEach(([region, score]) => {
            newScores[region] = (newScores[region] || 0) + score;
        });
        setCompositeScores(newScores);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculatePercentages(newScores);
        }
    };

    const calculatePercentages = async (finalScores: Record<string, number>) => {
        const total = Object.values(finalScores).reduce((a, b) => a + b, 0);
        const results = Object.entries(finalScores)
            .map(([region, score]) => ({
                region: region.charAt(0).toUpperCase() + region.slice(1),
                percent: Math.round((score / total) * 100)
            }))
            .sort((a, b) => b.percent - a.percent)
            .slice(0, 3);
        
        setPercentages(results);
        setStep('result');

        // Save DNA result to Supabase
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                await db.saveActivityScore({
                    score: results[0]?.percent || 0,
                    total: 100,
                    type: 'expedition',
                    level: 'Cultural DNA',
                    stateId: results[0]?.region || 'India',
                    metadata: { dna_results: results, all_scores: finalScores }
                });
                await db.awardXP(user.id, 500);
            }
        } catch (err) {
            console.error('Failed to save DNA result:', err);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFCF8] flex flex-col font-sans text-left">
            <Navbar />
            <main className="flex-grow flex items-center justify-center py-24 px-6">
                <div className="max-w-4xl w-full">
                    <AnimatePresence mode="wait">
                        {step === 'intro' && (
                            <motion.div 
                                key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                className="bg-white p-12 md:p-20 rounded-[4rem] shadow-3xl text-center border border-stone-100"
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/10 text-saffron text-[10px] font-black uppercase tracking-widest mb-10">
                                    <Sparkles size={14} /> The DNA Engine v2.0
                                </div>
                                <h1 className="text-6xl md:text-8xl font-serif font-black text-navy mb-8 leading-tight">
                                    Discover Your <br /> <span className="text-saffron italic">Cultural Blueprint</span>
                                </h1>
                                <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto italic leading-relaxed">
                                    "India is not just a place you're born into; it's a mix of energies you carry within your soul."
                                </p>
                                <button
                                    onClick={() => setStep('quiz')}
                                    className="px-12 py-6 bg-navy text-white rounded-full text-sm font-black uppercase tracking-widest hover:bg-saffron transition-all shadow-2xl flex items-center gap-4 mx-auto"
                                >
                                    Map My Identity <ArrowRight />
                                </button>
                            </motion.div>
                        )}

                        {step === 'quiz' && (
                            <motion.div 
                                key="quiz" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                                className="bg-white p-12 md:p-20 rounded-[4rem] shadow-3xl border border-stone-100 relative overflow-hidden"
                            >
                                <div className="flex justify-between items-center mb-16 relative z-10">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Step {currentQuestion + 1} of {questions.length}</p>
                                    <div className="h-1 w-32 bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-saffron w-1/3"></div>
                                    </div>
                                </div>
                                
                                <h2 className="text-4xl md:text-5xl font-serif font-black text-navy mb-16 leading-tight relative z-10">
                                    {questions[currentQuestion].text}
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                                    {questions[currentQuestion].options.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleAnswer(opt.scores)}
                                            className="p-8 text-left border-2 border-stone-50 bg-stone-50/30 rounded-3xl hover:border-saffron hover:bg-white transition-all duration-500 group"
                                        >
                                            <span className="text-lg font-bold text-gray-600 group-hover:text-navy group-hover:italic transition-colors">{opt.text}</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 'result' && (
                            <motion.div 
                                key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white p-12 md:p-20 rounded-[5rem] shadow-3xl border border-stone-100 text-center relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
                                    <PieChart size={300} />
                                </div>

                                <div className="relative z-10 space-y-12">
                                    <div className="w-20 h-20 bg-saffron/10 text-saffron rounded-3xl flex items-center justify-center mx-auto mb-10">
                                        <DnaIcon size={40} />
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Analysis Complete</p>
                                        <h2 className="text-5xl md:text-7xl font-serif font-black text-navy leading-tight">
                                            Your Soul is a <br /> <span className="text-saffron italic">Beautiful Blend</span>
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10">
                                        {percentages.map((p, i) => (
                                            <div key={i} className="p-10 bg-stone-50 rounded-[3rem] border border-stone-100 space-y-4 shadow-sm hover:shadow-lg transition-shadow">
                                                <p className="text-6xl font-black text-navy">{p.percent}%</p>
                                                <p className="text-sm font-black uppercase tracking-widest text-saffron">{p.region}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="p-10 bg-navy rounded-[3rem] text-white space-y-6 shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                                            <Sparkles size={100} />
                                        </div>
                                        <p className="text-lg italic font-light opacity-90 leading-relaxed max-w-2xl mx-auto relative z-10">
                                            "You carry the vibrant energy of {percentages[0]?.region} in your step, the soulful depth of {percentages[1]?.region} in your heart, and a touch of {percentages[2]?.region} elegance in your spirit."
                                        </p>
                                        <div className="pt-6 flex flex-wrap gap-4 justify-center relative z-10">
                                            <div className="px-6 py-2 bg-white/10 rounded-full text-[10px] font-black flex items-center gap-2"><MapPin size={12}/> Explore {percentages[0]?.region}</div>
                                            <div className="px-6 py-2 bg-white/10 rounded-full text-[10px] font-black flex items-center gap-2"><Sparkles size={12}/> Discover Festival</div>
                                        </div>
                                    </div>

                                    <div className="flex justify-center gap-6">
                                        <button onClick={() => setStep('intro')} className="px-10 py-4 border border-gray-200 rounded-full text-xs font-black uppercase tracking-widest hover:bg-gray-50 flex items-center gap-2 transition-all"><RefreshCw size={16}/> Retake Engine</button>
                                        <button className="px-10 py-4 bg-navy text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl hover:bg-saffron transition-all">Download Certificate</button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default CulturalDNA;
