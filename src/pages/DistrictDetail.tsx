import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { MapPin, History, Music, Utensils, ChevronLeft, ArrowRight, Share2, Heart, Sparkles, Globe, User } from 'lucide-react';
import { districtsData } from '../data/districtsData';
import { statesData } from '../data/statesData';
import { motion } from 'framer-motion';
import { generateDistrictProfile } from '../lib/gemini';

const DistrictDetail = () => {
    const { districtId } = useParams<{ districtId: string }>();
    const navigate = useNavigate();
    const [district, setDistrict] = useState<any>(null);
    const [state, setState] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDistrictData = async () => {
            setLoading(true);
            setError(null);
            
            try {
                // 1. Check static data first
                if (districtId && districtsData[districtId]) {
                    const data = districtsData[districtId];
                    setDistrict(data);
                    setState(statesData[data.stateId]);
                    setLoading(false);
                    return;
                }

                // 2. Fallback to AI generation if not in static data
                const normalizedId = districtId?.replace(/-/g, ' ') || 'Unknown';
                // Try to infer state from URL or context - for now we'll ask AI to identify state too
                const aiResponse = await generateDistrictProfile(normalizedId, "India");
                
                // Parse AI Response
                const parsedData = parseAIResponse(aiResponse, normalizedId);
                setDistrict(parsedData);
                setLoading(false);
            } catch (err: any) {
                console.error("Discovery Error:", err);
                setError("The cultural archives for this region are currently being restored. Please try another destination.");
                setLoading(false);
            }
        };

        fetchDistrictData();
        window.scrollTo(0, 0);
    }, [districtId]);

    const parseAIResponse = (text: string, name: string) => {
        const sections = text.split('\n');
        const getVal = (key: string) => {
            const line = sections.find(s => s.startsWith(key));
            return line ? line.replace(`${key}:`, '').trim() : '';
        };

        const highlights = getVal('HIGHLIGHTS').split(',').map(h => ({
            title: h.trim(),
            content: `A significant landmark in ${name} known for its cultural importance.`
        }));

        const dynamicImages = [
            `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80`,
            `https://images.unsplash.com/photo-1514222139-b576bb553ed7?auto=format&fit=crop&w=800&q=80`,
            `https://images.unsplash.com/photo-1599661046289-e318878417cc?auto=format&fit=crop&w=800&q=80`
        ];

        return {
            id: districtId,
            name: name.charAt(0).toUpperCase() + name.slice(1),
            description: getVal('DESCRIPTION'),
            history: getVal('HISTORY'),
            culture: getVal('CULTURE'),
            connectivity: getVal('CONNECTIVITY'),
            heroImage: `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80`,
            images: dynamicImages,
            highlights: highlights.length > 3 ? highlights.slice(0, 3) : highlights
        };
    };

    if (loading) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-[#FDFCF8]">
                <Navbar />
                <div className="flex flex-col items-center gap-8 max-w-md text-center px-6">
                    <div className="relative">
                        <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            className="w-32 h-32 rounded-[2rem] border-4 border-saffron/20 border-t-saffron flex items-center justify-center"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Sparkles className="text-saffron animate-pulse" size={32} />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-navy mb-4">Consulting the Archives</h2>
                        <p className="text-gray-500 italic">"Glimpsing into the soul of {districtId?.replace(/-/g, ' ')}... fetching cultural stories and ancient legends."</p>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 3 }}
                            className="h-full bg-saffron"
                        />
                    </div>
                </div>
            </div>
        );
    }

    if (error || !district) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-[#FDFCF8] text-center px-6">
                <Navbar />
                <div className="max-w-md space-y-6">
                    <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto">
                        <MapPin size={40} />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-navy">Region Undiscovered</h2>
                    <p className="text-gray-600">{error || "We couldn't find the data for this district. Our explorers are on their way!"}</p>
                    <button onClick={() => navigate('/map')} className="px-8 py-3 bg-navy text-white rounded-full font-bold">
                        Return to Map
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-[#FDFCF8]">
            <Navbar />

            {/* Premium Header */}
            <header className="relative h-[70vh] w-full overflow-hidden flex items-end">
                <motion.div 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, ease: "linear" }}
                    className="absolute inset-0 z-0"
                >
                    <img 
                        src={district.heroImage} 
                        alt={district.name} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-[#101820]/40 to-transparent"></div>
                </motion.div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => navigate(-1)}
                                className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-saffron transition-colors"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <div className="px-4 py-1 bg-saffron text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center gap-2">
                                <Sparkles size={10} /> AI Enhanced Discovery
                            </div>
                        </div>
                        
                        <div>
                            <p className="text-saffron font-bold text-lg mb-2 italic">Exploring {state?.name || 'India'}</p>
                            <h1 className="text-7xl md:text-9xl font-serif font-black text-white leading-tight">
                                {district.name}
                            </h1>
                        </div>

                        <div className="flex items-center gap-6">
                            <button 
                                onClick={() => {
                                    const planner = document.getElementById('travel-planner-section');
                                    if (planner) planner.scrollIntoView({ behavior: 'smooth' });
                                    else navigate('/');
                                }}
                                className="flex items-center gap-2 px-8 py-3 bg-white text-navy font-black text-sm uppercase rounded-full hover:bg-saffron hover:text-white transition-all shadow-xl"
                            >
                                Travel Packages <ArrowRight size={18} />
                            </button>
                            <div className="flex gap-4">
                                <button className="p-3 border border-white/20 rounded-full text-white hover:bg-white/10 transition-colors"><Heart size={18} /></button>
                                <button className="p-3 border border-white/20 rounded-full text-white hover:bg-white/10 transition-colors"><Share2 size={18} /></button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </header>

            <main className="flex-grow">
                {/* Information Grid */}
                <section className="max-w-7xl mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                        {/* Left Content */}
                        <div className="lg:col-span-7 space-y-16">
                            <div className="space-y-8">
                                <h2 className="text-4xl font-serif font-bold text-navy flex items-center gap-4">
                                    The Essence of {district.name} <Globe className="text-saffron animate-pulse" size={24} />
                                </h2>
                                <p className="text-xl text-gray-600 leading-relaxed text-justify first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:mr-3 first-letter:float-left">
                                    {district.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="p-10 bg-white rounded-[3rem] shadow-xl shadow-orange-100/50 border border-orange-50 transform hover:-translate-y-2 transition-transform duration-500">
                                    <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-saffron mb-6 shadow-inner">
                                        <History size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-navy mb-4">Historical Legacy</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">{district.history}</p>
                                </div>
                                <div className="p-10 bg-white rounded-[3rem] shadow-xl shadow-indigo-100/50 border border-indigo-50 transform hover:-translate-y-2 transition-transform duration-500">
                                    <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 shadow-inner">
                                        <Music size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-navy mb-4">Cultural Vibe</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">{district.culture}</p>
                                </div>
                            </div>

                            <div className="space-y-10">
                                <h3 className="text-3xl font-serif font-bold text-navy flex items-center gap-4">
                                    <MapPin className="text-saffron" /> Key Highlights
                                </h3>
                                <div className="space-y-6">
                                    {district.highlights.map((h: any, i: number) => (
                                        <motion.div 
                                            key={i} 
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.2 }}
                                            className="flex gap-6 group cursor-default p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all"
                                        >
                                            <div className="text-5xl font-serif font-black text-gray-100 group-hover:text-saffron transition-colors duration-500">0{i+1}</div>
                                            <div className="pt-2">
                                                <h4 className="text-xl font-bold text-navy mb-1 group-hover:translate-x-2 transition-transform duration-500">{h.title}</h4>
                                                <p className="text-gray-500 text-sm leading-relaxed">{h.content}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar */}
                        <div className="lg:col-span-5 space-y-12">
                            <div className="sticky top-32 space-y-10">
                                <div className="rounded-[3rem] overflow-hidden shadow-2xl group">
                                    <img 
                                        src={district.images[0]} 
                                        alt="Gallery 1" 
                                        className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    {district.images.slice(1).map((img: string, i: number) => (
                                        <div key={i} className="rounded-3xl overflow-hidden h-44 shadow-xl border-4 border-white">
                                            <img src={img} alt={`Gallery ${i+2}`} className="w-full h-full object-cover hover:scale-125 transition-transform duration-700" />
                                        </div>
                                    ))}
                                </div>
                                <div className="p-10 bg-navy rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-saffron/10 rounded-full blur-3xl"></div>
                                    <h4 className="text-2xl font-serif font-bold relative z-10">Plan Your Visit</h4>
                                    <div className="space-y-6 relative z-10 my-8">
                                        <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                                            <div className="p-2 bg-white/10 rounded-lg"><Utensils size={18} /></div>
                                            <div>
                                                <p className="text-[10px] uppercase opacity-40 font-black tracking-widest">Connectivity</p>
                                                <p className="font-bold text-sm">{district.connectivity}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-white/10 rounded-lg"><MapPin size={18} /></div>
                                            <div>
                                                <p className="text-[10px] uppercase opacity-40 font-black tracking-widest">Type</p>
                                                <p className="font-bold text-sm">Regional Administrative Hub</p>
                                            </div>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => navigate('/')}
                                        className="w-full py-4 bg-saffron text-navy font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-white hover:text-navy transition-all duration-300 shadow-xl"
                                    >
                                        Explore Transport
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tour & Packages Section */}
                <section id="travel-planner-section" className="bg-[#101820] py-32 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/5 rounded-full blur-[120px] pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>
                    
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="text-center space-y-4 mb-20">
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-block px-6 py-2 bg-saffron/10 border border-saffron/20 rounded-full text-saffron text-xs font-black uppercase tracking-widest"
                            >
                                Curated Experiences
                            </motion.div>
                            <h2 className="text-5xl md:text-7xl font-serif font-black text-white">Digital Itinerary & Tour Packages</h2>
                            <p className="text-gray-400 max-w-2xl mx-auto">Skip the generic planning and dive straight into the heart of {district.name} with our expert-crafted cultural trails.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {/* Package 1 */}
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className="bg-white/[0.03] border border-white/5 rounded-[3rem] p-10 space-y-8 flex flex-col hover:border-saffron/30 transition-all group"
                            >
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="w-16 h-16 bg-saffron/10 rounded-2xl flex items-center justify-center text-saffron group-hover:bg-saffron group-hover:text-white transition-all duration-500">
                                            <Sparkles size={32} />
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase font-black">1-Day Trail</p>
                                            <p className="text-saffron font-bold text-xl">₹2,499<span className="text-xs text-gray-600 font-normal"> / pp</span></p>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-white">The Heritage Glimpse</h3>
                                    <p className="text-gray-500 text-sm italic">Perfect for travelers on a tight schedule who want to witness the iconic landmarks.</p>
                                </div>
                                <ul className="space-y-4 flex-grow">
                                    {['Sunrise Monument Visit', 'Authentic Local Breakfast', 'Major Museum Entry', 'State Souvenir Box'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-300 text-xs">
                                            <div className="w-1.5 h-1.5 bg-saffron rounded-full"></div> {item}
                                        </li>
                                    ))}
                                </ul>
                                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-[10px] uppercase tracking-widest group-hover:bg-saffron group-hover:text-white group-hover:border-transparent transition-all">
                                    Book This Trail
                                </button>
                            </motion.div>

                            {/* Package 2 */}
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className="bg-white/[0.03] border-2 border-saffron/20 rounded-[3rem] p-10 space-y-8 flex flex-col hover:border-saffron/50 transition-all group relative transform scale-105 shadow-2xl shadow-saffron/5"
                            >
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-saffron text-navy px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Best Value</div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-navy transition-all duration-500">
                                            <MapPin size={32} />
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase font-black">3-Day Deep Dive</p>
                                            <p className="text-white font-bold text-xl">₹6,999<span className="text-xs text-gray-600 font-normal"> / pp</span></p>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-white">The Cultural DNA Tour</h3>
                                    <p className="text-gray-500 text-sm italic">Unlock the soul of {district.name} with village visits and artisan workshops.</p>
                                </div>
                                <ul className="space-y-4 flex-grow">
                                    {['Home-stay Experience', 'Hands-on Craft Workshop', 'Traditional Music Night', 'Hidden Gems Exploration'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-300 text-xs">
                                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> {item}
                                        </li>
                                    ))}
                                </ul>
                                <button className="w-full py-4 bg-saffron text-navy rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl">
                                    Reserve Package
                                </button>
                            </motion.div>

                            {/* Package 3 - Guide Mockup */}
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className="bg-white/[0.03] border border-white/5 rounded-[3rem] p-10 space-y-8 flex flex-col hover:border-emerald-500/30 transition-all group"
                            >
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                                            <User size={32} />
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase font-black">Private Guide</p>
                                            <p className="text-emerald-400 font-bold text-xl">₹1,200<span className="text-xs text-gray-600 font-normal"> / day</span></p>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-white">Local Storyteller</h3>
                                    <p className="text-gray-500 text-sm italic">Personalized walks with professional guides who know the untold stories.</p>
                                </div>
                                
                                {/* Guide Info */}
                                <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 space-y-4 flex-grow">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-stone-800 border-2 border-emerald-500/30 overflow-hidden">
                                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100" className="w-full h-full object-cover" alt="" />
                                        </div>
                                        <div>
                                            <p className="text-white font-bold text-sm">Amara K.</p>
                                            <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Heritage Expert</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-400 leading-relaxed italic">"I've explored every alley of {district.name} for 15 years. Let me show you the magic behind the monuments."</p>
                                </div>

                                <button className="w-full py-4 bg-transparent border-2 border-emerald-500/20 rounded-2xl text-emerald-400 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-500/10 transition-all">
                                    Contact Guide
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default DistrictDetail;
