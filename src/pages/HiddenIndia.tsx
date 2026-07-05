import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Sparkles, ArrowRight, Camera, Compass, X, Plus, Image as ImageIcon, Send, CheckCircle2, Share2 } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { db } from '../utils/api';
import { supabase } from '../lib/supabase';

const initialGems = [
    {
        id: '1',
        title: 'Lonar Lake, Maharashtra',
        description: 'A 50,000-year-old meteorite impact crater lake with alkaline water that turns pink.',
        longDescription: 'Lonar Lake is a saline, alkaline water body, located at Lonar in Buldhana district, Maharashtra, India. It was created by a meteorite impact during the Pleistocene Epoch. It is one of the only four known basaltic impact craters on Earth, and it is a notified National Geo-heritage Monument. The water turns pink due to the presence of haloarchaea microbes.',
        image: 'https://images.unsplash.com/photo-1544731612-de7f96afe55f?auto=format&fit=crop&q=80',
        category: 'Geological Wonder',
        location: 'Buldhana District'
    },
    {
        id: '2',
        title: 'Mawlynnong, Meghalaya',
        description: 'Known as the Cleanest Village in Asia, featuring living root bridges and balancing rocks.',
        longDescription: 'Mawlynnong is a village in the East Khasi Hills district of the Meghalaya state in North East India. It is notable for its cleanliness and was chosen by Discover India magazine as the cleanest village in Asia. The community-led sanitation and waste management systems are a model for sustainable tourism. It is also famous for the Living Root Bridges made of rubber tree roots.',
        image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&q=80',
        category: 'Eco-Tourism',
        location: 'East Khasi Hills'
    },
    {
        id: '3',
        title: 'Spiti Valley, Himachal',
        description: 'A cold desert mountain valley with ancient monasteries like Key Gompa perched on cliffs.',
        longDescription: 'Spiti Valley is a cold desert mountain valley located high in the Himalayas in the north-eastern part of the Indian state of Himachal Pradesh. The name "Spiti" means "The Middle Land", i.e. the land between Tibet and India. It is home to some of the oldest monasteries in the world, including Key Monastery and Tabo Monastery.',
        image: 'https://images.unsplash.com/photo-1581403444453-277508499279?auto=format&fit=crop&q=80',
        category: 'Spiritual Escape',
        location: 'Lahaul and Spiti'
    },
    {
        id: '4',
        title: 'Hampi Boulders, Karnataka',
        description: 'A surreal landscape of million-year-old boulders surrounding the ruins of Vijayanagara.',
        longDescription: 'The landscape of Hampi is dominated by river-cut tectonic plate movements which formed thousands of massive granite boulders across the hills. This prehistoric terrain served as the backdrop for the glorious Vijayanagara Empire. Today, it is a UNESCO World Heritage site and a paradise for bouldering enthusiasts and history buffs alike.',
        image: 'https://images.unsplash.com/photo-1600100397561-433ff4b5bf1c?auto=format&fit=crop&q=80',
        category: 'Heritage',
        location: 'Hampi'
    }
];

const HiddenIndia = () => {
    const [selectedGem, setSelectedGem] = useState<any>(null);
    const [isAdding, setIsAdding] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [gems, setGems] = useState(initialGems);

    // Form states
    const [newGem, setNewGem] = useState({
        title: '',
        description: '',
        category: 'Offbeat',
        image: ''
    });

    useEffect(() => {
        fetchGems();
    }, []);

    const fetchGems = async () => {
        try {
            const data = await db.getHiddenGems();
            if (data && data.length > 0) {
                // Map Supabase fields to local state shape
                const mappedGems = data.map((item: any) => ({
                    id: item.id.toString(),
                    title: item.title,
                    description: item.description,
                    longDescription: item.description, // For now use same
                    image: item.image_url || 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80',
                    category: item.category || 'Offbeat',
                    location: item.state_id
                }));
                setGems([...initialGems, ...mappedGems]);
            }
        } catch (err) {
            console.error('Failed to fetch gems:', err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                alert('Please login to contribute a gem!');
                return;
            }

            await db.submitHiddenGem({
                title: newGem.title,
                description: newGem.description,
                locationType: newGem.category,
                imageUrl: newGem.image || undefined,
                stateId: 'india' // Default
            });

            setSubmitted(true);
            
            // Reward XP for contribution
            await db.awardXP(user.id, 200);

            setTimeout(() => {
                setIsAdding(false);
                setSubmitted(false);
                setNewGem({ title: '', description: '', category: 'Offbeat', image: '' });
                fetchGems(); // Refresh list
            }, 2000);
        } catch (err: any) {
            alert(err.message || 'Failed to submit discovery.');
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFCF8] flex flex-col">
            <Navbar />
            
            {/* Hero Section */}
            <header className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80" 
                        className="w-full h-full object-cover brightness-50"
                        alt="Hidden India Hero"
                    />
                    <div className="absolute inset-0 bg-navy/40 mix-blend-multiply"></div>
                </div>
                <div className="relative z-10 text-center text-white px-4 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-saffron/20 backdrop-blur-xl border border-saffron/30 text-saffron mb-8 text-xs font-black tracking-[0.4em] uppercase"
                    >
                        <Compass className="animate-spin-slow" size={16} /> Exploring the Uncharted
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-7xl md:text-9xl font-serif font-black mb-8 leading-tight"
                    >
                        Hidden <span className="italic text-saffron">India</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl md:text-2xl font-light opacity-80 leading-relaxed max-w-2xl mx-auto italic"
                    >
                        Discover the souls of places that tourists often miss. Real stories, real secrets.
                    </motion.p>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-32 w-full space-y-32">
                
                {/* Intro Title */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                    <div className="space-y-4 max-w-2xl">
                        <h2 className="text-5xl font-serif font-bold text-navy">Curated Secrets</h2>
                        <p className="text-gray-500 font-medium leading-relaxed">
                            A collaborative archive of India's most extraordinary offbeat locations, documented by travelers and locals.
                        </p>
                    </div>
                    <button 
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-navy text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-saffron transition-all shadow-xl hover:-translate-y-1"
                    >
                        <Plus size={18} /> Contribute A Gem
                    </button>
                </div>

                {/* Gems Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {gems.map((gem, index) => (
                        <motion.div
                            key={gem.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedGem(gem)}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl mb-10 group-hover:shadow-saffron/20 group-hover:shadow-3xl transition-all duration-500">
                                <img 
                                    src={gem.image} 
                                    alt={gem.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                                <div className="absolute bottom-10 left-10 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    <span className="flex items-center gap-2 text-white font-bold"><Camera size={18} className="text-saffron"/> View Full Story</span>
                                </div>
                                <div className="absolute top-10 right-10 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-[10px] font-black uppercase tracking-widest border border-white/20">
                                    {gem.category}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-3xl font-serif font-bold text-navy group-hover:text-saffron transition-colors">
                                        {gem.title}
                                    </h3>
                                    <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-navy group-hover:text-white transition-all shadow-sm">
                                        <ArrowRight size={20} />
                                    </div>
                                </div>
                                <p className="text-gray-500 leading-relaxed italic text-lg line-clamp-2">
                                    "{gem.description}"
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </section>
            </main>

            {/* Footer Background Section */}
            <section className="bg-navy py-32 text-center text-white relative overflow-hidden mt-32">
                 <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,#f97316_0%,transparent_70%)]"></div>
                 </div>
                 <div className="relative z-10 max-w-3xl mx-auto space-y-10 px-6">
                    <Sparkles className="mx-auto text-saffron" size={60} />
                    <h2 className="text-5xl md:text-7xl font-serif font-black">Become a <span className="text-saffron italic">Guardian</span> of Heritage</h2>
                    <p className="text-xl text-blue-100/60 leading-relaxed font-light">
                        Help us document the untold legends of India. Your contributions help keep our common heritage alive.
                    </p>
                    <button 
                        onClick={() => setIsAdding(true)}
                        className="px-12 py-5 bg-saffron text-navy rounded-full font-black text-sm uppercase tracking-widest transition-all shadow-2xl hover:scale-105 active:scale-95"
                    >
                        Submit Your Discovery
                    </button>
                 </div>
            </section>

            <Footer />

            {/* DETAIL MODAL */}
            <AnimatePresence>
                {selectedGem && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-10 backdrop-blur-2xl bg-navy/80"
                        onClick={() => setSelectedGem(null)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
                            className="bg-[#FDFCF8] max-w-5xl w-full rounded-[4rem] overflow-hidden shadow-3xl max-h-[90vh] flex flex-col md:flex-row relative"
                            onClick={e => e.stopPropagation()}
                        >
                            <button onClick={() => setSelectedGem(null)} className="absolute top-8 right-8 z-50 p-3 bg-white/20 hover:bg-saffron hover:text-white rounded-full backdrop-blur-xl transition-all">
                                <X size={24} />
                            </button>
                            
                            <div className="md:w-1/2 h-80 md:h-auto relative">
                                <img src={selectedGem.image} alt={selectedGem.title} className="w-full h-full object-cover" />
                                <div className="absolute top-10 left-10 px-6 py-2 bg-saffron text-navy text-[10px] font-black uppercase tracking-widest rounded-full">{selectedGem.category}</div>
                            </div>
                            
                            <div className="md:w-1/2 p-12 md:p-20 overflow-y-auto space-y-10 custom-scrollbar">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-saffron font-bold text-xs uppercase tracking-widest">
                                        <MapPin size={14} /> {selectedGem.location || 'India'}
                                    </div>
                                    <h3 className="text-5xl font-serif font-black text-navy">{selectedGem.title}</h3>
                                </div>
                                <div className="space-y-6">
                                    <p className="text-xl text-navy font-bold leading-relaxed italic border-l-4 border-saffron pl-6">
                                        {selectedGem.description}
                                    </p>
                                    <p className="text-gray-600 leading-relaxed text-justify">
                                        {selectedGem.longDescription || selectedGem.description}
                                    </p>
                                </div>
                                <div className="pt-10 border-t border-gray-100 flex flex-wrap gap-6">
                                    <button className="flex-1 py-4 bg-navy text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-saffron transition-all">Plan Trip Here</button>
                                    <button className="p-4 border border-gray-200 rounded-2xl text-gray-400 hover:text-navy group transition-all"><Share2 size={24} className="group-hover:scale-110" /></button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ADD GEM MODAL */}
            <AnimatePresence>
                {isAdding && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-2xl bg-navy/80"
                        onClick={() => !submitted && setIsAdding(false)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }}
                            className="bg-white max-w-lg w-full rounded-[3rem] p-10 md:p-16 shadow-3xl text-center relative"
                            onClick={e => e.stopPropagation()}
                        >
                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-10">
                                        <div className="space-y-4">
                                            <div className="w-16 h-16 bg-saffron/10 text-saffron rounded-2xl flex items-center justify-center mx-auto mb-4">
                                                <Compass size={32} />
                                            </div>
                                            <h3 className="text-3xl font-serif font-black text-navy">Contribute Gem</h3>
                                            <p className="text-gray-400 text-sm">Fill in the details of the secret treasure you found. Our curators will verify it.</p>
                                        </div>
                                        
                                        <form onSubmit={handleSubmit} className="space-y-5 text-left">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Gem Title</label>
                                                <input 
                                                    required type="text" placeholder="e.g. Secret Waterfall, Munnar" 
                                                    className="w-full bg-gray-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-saffron/20 outline-none font-bold"
                                                    value={newGem.title}
                                                    onChange={e => setNewGem({...newGem, title: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Brief Description</label>
                                                <textarea 
                                                    required rows={3} placeholder="Tell us why this place is special..." 
                                                    className="w-full bg-gray-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-saffron/20 outline-none text-sm leading-relaxed"
                                                    value={newGem.description}
                                                    onChange={e => setNewGem({...newGem, description: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Photo URL (Unsplash)</label>
                                                <div className="relative">
                                                     <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                                     <input 
                                                        type="url" placeholder="https://unsplash.com/..." 
                                                        className="w-full bg-gray-50 border-none rounded-2xl p-5 pl-14 focus:ring-2 focus:ring-saffron/20 outline-none text-xs"
                                                        value={newGem.image}
                                                        onChange={e => setNewGem({...newGem, image: e.target.value})}
                                                     />
                                                </div>
                                            </div>
                                            <button className="w-full py-5 bg-navy text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-saffron transition-all shadow-xl flex items-center justify-center gap-3 mt-4">
                                                Submit Discovery <Send size={16} />
                                            </button>
                                        </form>
                                    </motion.div>
                                ) : (
                                    <motion.div key="success" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-20 space-y-8">
                                        <div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-200">
                                            <CheckCircle2 size={48} />
                                        </div>
                                        <div className="space-y-4">
                                            <h3 className="text-3xl font-serif font-black text-navy">Spoken Into Legend!</h3>
                                            <p className="text-gray-500 font-medium">Your contribution has been sent to our keepers of heritage for verification. Thank you for being a part of Bharat Verse.</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HiddenIndia;
