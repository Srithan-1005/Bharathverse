import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Sparkles, Navigation, Calendar, Plane, Loader2, Users, CreditCard, Utensils, Heart, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Headphones, FileText } from 'lucide-react';
import { generateTravelPackages } from '../../lib/gemini';

interface TravelPlan {
    name: string;
    duration: string;
    cost: string;
    accommodation: string;
    transport: string;
    meals: string;
    itinerary: string;
    guidance: string;
    documents: string;
}

const TravelPlanner: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [plan, setPlan] = useState<TravelPlan | null>(null);
    const [error, setError] = useState<string | null>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    // Form State
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [budget, setBudget] = useState('Standard');
    const [interests, setInterests] = useState<string[]>([]);
    const [stayType, setStayType] = useState('4-Star Hotel');
    const [food, setFood] = useState('Veg (North Indian/Regional)');

    const nextStep = () => {
        if (step === 1 && (!from || !to)) {
            setError("Please provide both source and destination.");
            return;
        }
        setError(null);
        setStep(s => Math.min(s + 1, 4));
    };

    const prevStep = () => {
        setError(null);
        setStep(s => Math.max(s - 1, 1));
    };

    const toggleInterest = (interest: string) => {
        setError(null);
        setInterests(prev => 
            prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
        );
    };

    const handleGenerate = async () => {
        if (!from || !to) {
            setError("Please provide both source and destination.");
            return;
        }

        setLoading(true);
        setError(null);
        setPlan(null);

        try {
            const aiResponse = await generateTravelPackages({
                from,
                to,
                guests: { adults, children },
                budget,
                interests,
                stayType,
                food
            });
            
            const parsedPlan = parseAIPlan(aiResponse);
            setPlan(parsedPlan);
            
            // Redirect to the new dedicated travel plan page with the generated data
            navigate('/travel-plan', { state: { plan: parsedPlan } });
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    const parseAIPlan = (text: string): TravelPlan => {
        const getVal = (key: string) => {
            const regex = new RegExp(`${key}:([\\s\\S]*?)(?=\\n[A-Z\\s]+:|$)`, 'i');
            const match = text.match(regex);
            return match ? match[1].trim() : '';
        };

        return {
            name: getVal('PACKAGE NAME'),
            duration: getVal('DURATION'),
            cost: getVal('TOTAL COST'),
            accommodation: getVal('ACCOMMODATION'),
            transport: getVal('TRANSPORTATION'),
            meals: getVal('MEALS'),
            itinerary: getVal('DAILY ITINERARY'),
            guidance: getVal('AGENCY GUIDANCE'),
            documents: getVal('DOCUMENTS REQUIRED'),
        };
    };

    const steps = [
        { id: 1, title: 'Destinations', icon: <Navigation size={18} /> },
        { id: 2, title: 'Travelers', icon: <Users size={18} /> },
        { id: 3, title: 'Preferences', icon: <CreditCard size={18} /> },
        { id: 4, title: 'Interests', icon: <Heart size={18} /> },
    ];

    return (
        <section id="travel-planner-section" className="py-24 relative overflow-hidden bg-[#FDFCF8]">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex justify-center items-center gap-2 mb-2">
                        <div className="w-12 h-px bg-saffron/30"></div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-saffron">Bharat Yatra Agency</span>
                        <div className="w-12 h-px bg-saffron/30"></div>
                    </motion.div>
                    <h2 className="text-5xl md:text-7xl font-serif font-black text-navy">
                        Design Your <span className="text-saffron italic">Exclusive</span> Tour
                    </h2>
                </div>

                <div className="max-w-5xl mx-auto">
                    {/* Wizard Nav */}
                    {step < 5 && (
                        <div className="flex justify-between mb-16 relative">
                            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
                            {steps.map((s) => (
                                <div key={s.id} className="relative z-10 flex flex-col items-center gap-3">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-lg ${step >= s.id ? 'bg-navy text-white' : 'bg-white text-gray-400 border border-gray-100'}`}>
                                        {step > s.id ? <CheckCircle2 size={24} /> : s.icon}
                                    </div>
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s.id ? 'text-navy' : 'text-gray-300'}`}>{s.title}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Form Container */}
                    <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-stone-100 min-h-[500px] flex flex-col">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div 
                                    key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                    className="space-y-10 flex-1"
                                >
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-serif font-bold text-navy">Where does the magic begin?</h3>
                                        <p className="text-gray-400">Specify your starting point and the destination of your dreams.</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Location (Source)</label>
                                            <div className="relative">
                                                <Navigation className="absolute left-6 top-1/2 -translate-y-1/2 text-saffron" size={20} />
                                                <input type="text" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="e.g. New Delhi" className="w-full bg-gray-50 border-none rounded-2xl py-6 pl-16 pr-6 focus:ring-2 focus:ring-saffron/20 outline-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Destination (Dream Land)</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-saffron" size={20} />
                                                <input type="text" value={to} onChange={(e) => setTo(e.target.value)} placeholder="e.g. Leh, Ladakh" className="w-full bg-gray-50 border-none rounded-2xl py-6 pl-16 pr-6 focus:ring-2 focus:ring-saffron/20 outline-none" />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div 
                                    key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                    className="space-y-10 flex-1"
                                >
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-serif font-bold text-navy">Who is traveling?</h3>
                                        <p className="text-gray-400">Help us understand the group size for a comfortable journey.</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="p-10 bg-gray-50 rounded-3xl flex items-center justify-between">
                                            <div>
                                                <p className="font-bold text-navy">Adults</p>
                                                <p className="text-xs text-gray-400">Age 12+</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <button onClick={() => setAdults(Math.max(1, adults - 1))} className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-navy">-</button>
                                                <span className="text-xl font-black text-navy">{adults}</span>
                                                <button onClick={() => setAdults(adults + 1)} className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-navy">+</button>
                                            </div>
                                        </div>
                                        <div className="p-10 bg-gray-50 rounded-3xl flex items-center justify-between">
                                            <div>
                                                <p className="font-bold text-navy">Children</p>
                                                <p className="text-xs text-gray-400">Age 2-12</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <button onClick={() => setChildren(Math.max(0, children - 1))} className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-navy">-</button>
                                                <span className="text-xl font-black text-navy">{children}</span>
                                                <button onClick={() => setChildren(children + 1)} className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-navy">+</button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div 
                                    key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                    className="space-y-10 flex-1"
                                >
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-serif font-bold text-navy">Stay & Budget</h3>
                                        <p className="text-gray-400">Select the comfort level for your odyssey.</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Budget Range</label>
                                            <div className="grid grid-cols-3 gap-2">
                                                {['Low', 'Standard', 'Luxury'].map(b => (
                                                    <button key={b} onClick={() => setBudget(b)} className={`py-4 rounded-xl font-bold text-xs transition-all ${budget === b ? 'bg-navy text-white shadow-lg' : 'bg-gray-50 text-gray-400'}`}>{b}</button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Accommodation Type</label>
                                            <select value={stayType} onChange={(e) => setStayType(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-saffron/20 appearance-none font-bold text-navy">
                                                <option>3-Star Hotel</option>
                                                <option>4-Star Hotel</option>
                                                <option>5-Star Luxury Resort</option>
                                                <option>Heritage Haveli</option>
                                                <option>Homestay / Boutique</option>
                                            </select>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div 
                                    key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                    className="space-y-10 flex-1"
                                >
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-serif font-bold text-navy">Interests & Mood</h3>
                                        <p className="text-gray-400">What flavor of experience are you looking for?</p>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {['Adventure', 'Culture', 'Religious', 'Leisure', 'Couple', 'Wildlife', 'History', 'Wellness'].map(i => (
                                            <button 
                                                key={i} 
                                                onClick={() => toggleInterest(i)}
                                                className={`py-6 rounded-2xl flex flex-col items-center gap-3 transition-all ${interests.includes(i) ? 'bg-saffron text-white shadow-xl scale-105' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                                            >
                                                <Sparkles size={20} />
                                                <span className="text-[10px] font-black uppercase tracking-widest">{i}</span>
                                            </button>
                                        ))}
                                    </div>
                                    <div className="space-y-4 pt-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Food Preferences</label>
                                        <div className="flex gap-4">
                                            {['Veg', 'Non-Veg', 'Jain/Regional'].map(f => (
                                                <button key={f} onClick={() => setFood(f)} className={`flex-1 py-4 rounded-xl font-bold text-xs ${food.includes(f) ? 'bg-green-600 text-white' : 'bg-gray-50 text-gray-400'}`}>{f}</button>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 5 && !plan && (
                                <div className="h-full flex flex-col items-center justify-center space-y-8 py-20">
                                    <Loader2 className="w-16 h-16 text-saffron animate-spin" />
                                    <div className="text-center">
                                        <h3 className="text-3xl font-serif font-bold text-navy mb-2">Architecting Your Journey</h3>
                                        <p className="text-gray-400 italic">"Our consultants are sourcing the best hotels and hidden gems in {to}..."</p>
                                    </div>
                                </div>
                            )}

                            {step === 5 && plan && (
                                <motion.div 
                                    ref={resultsRef} 
                                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                                    className="space-y-12"
                                >
                                    {/* Professional Agency Result Card */}
                                    <div className="rounded-[3rem] overflow-hidden bg-[#101820] text-white shadow-2xl relative">
                                        <div className="absolute top-0 right-0 p-8">
                                            <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=200" className="w-24 h-24 rounded-full opacity-20 rotate-12" alt="Decorative" />
                                        </div>
                                        
                                        <div className="p-10 md:p-16 space-y-10">
                                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                                <div className="space-y-2">
                                                    <div className="px-4 py-1.5 bg-saffron text-navy text-[10px] font-black uppercase tracking-[0.2em] rounded-full inline-block">Official Travel Voucher</div>
                                                    <h3 className="text-5xl md:text-7xl font-serif font-black">{plan.name}</h3>
                                                    <p className="text-saffron italic text-xl">{plan.duration}</p>
                                                </div>
                                                <div className="bg-white/10 p-8 rounded-[2.5rem] backdrop-blur-md border border-white/5 text-right min-w-[250px]">
                                                    <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Estimated Investment</p>
                                                    <p className="text-4xl font-black">{plan.cost}</p>
                                                    <p className="text-[10px] text-green-400 font-bold mt-2 flex items-center justify-end gap-1"><CheckCircle2 size={12} /> All taxes included</p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                <ResultItem icon={<MapPin />} title="Accommodation" value={plan.accommodation} />
                                                <ResultItem icon={<Plane />} title="Transportation" value={plan.transport} />
                                                <ResultItem icon={<Utensils />} title="Meal Plan" value={plan.meals} />
                                            </div>

                                            <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5 space-y-8">
                                                <h4 className="text-2xl font-serif font-bold text-saffron flex items-center gap-3">
                                                    <Calendar /> Your Expert Itinerary
                                                </h4>
                                                <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-sm border-l-2 border-saffron/20 pl-8 ml-2">
                                                    {plan.itinerary}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="p-8 bg-navy/50 rounded-3xl space-y-4">
                                                    <h5 className="font-bold flex items-center gap-2"><Headphones size={18} className="text-saffron"/> Agency Guidance</h5>
                                                    <p className="text-xs text-gray-400 italic leading-relaxed">{plan.guidance}</p>
                                                </div>
                                                <div className="p-8 bg-navy/50 rounded-3xl space-y-4">
                                                    <h5 className="font-bold flex items-center gap-2"><FileText size={18} className="text-saffron"/> Required Documents</h5>
                                                    <p className="text-xs text-gray-400 leading-relaxed">{plan.documents}</p>
                                                </div>
                                            </div>

                                            <div className="flex flex-col md:flex-row gap-6 items-center border-t border-white/10 pt-10">
                                                <div className="flex-1 flex gap-4 text-xs font-bold text-gray-400">
                                                    <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-green-500"/> Travel Insurance Included</span>
                                                    <span className="flex items-center gap-2"><Users size={16} className="text-green-500"/> 24/7 Support</span>
                                                </div>
                                                <button className="px-12 py-5 bg-saffron text-navy font-black text-xs uppercase tracking-widest rounded-full hover:bg-white hover:text-navy transition-all shadow-xl">
                                                    Finalize & Book Now
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => setStep(1)} className="text-navy font-bold flex items-center gap-2 mx-auto"><ChevronLeft size={18}/> Start New Planning</button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Navigation Controls */}
                        {step < 5 && (
                            <div className="flex justify-between items-center mt-12 pt-12 border-t border-gray-50">
                                <button
                                    onClick={prevStep}
                                    className={`px-8 py-3 font-bold text-sm flex items-center gap-2 ${step === 1 ? 'opacity-0' : 'text-gray-400 hover:text-navy'}`}
                                >
                                    <ChevronLeft size={18} /> Back
                                </button>
                                
                                <div className="flex items-center gap-6">
                                    {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
                                    {step < 4 ? (
                                        <button
                                            onClick={nextStep}
                                            className="px-10 py-4 bg-navy text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-saffron transition-all shadow-lg"
                                        >
                                            Confirm & Next <ChevronRight size={18} />
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleGenerate}
                                            disabled={loading}
                                            className="px-12 py-5 bg-saffron text-navy font-black text-xs uppercase tracking-[0.2em] rounded-2xl flex items-center gap-3 hover:translate-y-[-4px] transition-all shadow-2xl relative overflow-hidden group"
                                        >
                                            <span className="relative z-10">Generate Expert Plan</span>
                                            <Sparkles size={18} className="relative z-10" />
                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

const ResultItem = ({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) => (
    <div className="p-6 bg-white/5 rounded-[2.5rem] border border-white/5 space-y-2">
        <div className="text-saffron">{icon}</div>
        <div>
            <p className="text-[10px] uppercase font-black tracking-widest text-gray-500">{title}</p>
            <p className="text-sm font-bold text-gray-200">{value}</p>
        </div>
    </div>
);

export default TravelPlanner;
