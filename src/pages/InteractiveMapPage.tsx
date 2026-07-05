import { useState } from 'react';
import IndiaMap from '../components/map/IndiaMap';
import { AnimatePresence, motion } from 'framer-motion';
import { statesData } from '../data/statesData';
import { X, MapPin, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SoundOfIndia from '../components/audio/SoundOfIndia';

const InteractiveMapPage = () => {
    const [selectedStateId, setSelectedStateId] = useState<string | null>(null);
    const [isTimeTravelActive, setIsTimeTravelActive] = useState(false);

    const handleStateSelect = (stateId: string) => {
        if (stateId === 'rest-of-india') return; // Ignore non-interactive parts
        setSelectedStateId(stateId);
    };

    const selectedStateData = selectedStateId ? statesData[selectedStateId] : null;

    return (
        <div className="min-h-screen bg-stone-50 relative overflow-hidden">
            {/* Navigation Bar Placeholder or Back Button */}
            <div className="absolute top-0 left-0 w-full p-4 z-50 flex justify-between items-center pointer-events-none">
                <Link to="/" className="pointer-events-auto px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-sm text-navy font-bold hover:bg-white transition-colors">
                    ← Back to Home
                </Link>
            </div>

            <AnimatePresence mode="wait">
                {!selectedStateId && (
                    <motion.div
                        className="w-full h-full min-h-screen flex flex-col items-center justify-center"
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-navy mt-12 mb-8 text-center px-4">
                            Interactive India
                        </h1>
                        <IndiaMap onStateSelect={handleStateSelect} isFullPage={true} />
                        
                        {/* Time Travel Toggle */}
                        <div className="absolute top-24 left-6 flex items-center gap-4 z-50">
                            <button 
                                onClick={() => setIsTimeTravelActive(!isTimeTravelActive)}
                                className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold shadow-xl transition-all border-2 ${isTimeTravelActive ? 'bg-navy text-white border-saffron' : 'bg-white/80 text-navy border-transparent hover:bg-white'}`}
                            >
                                <Clock className={isTimeTravelActive ? 'text-saffron animate-pulse' : ''} size={20} />
                                {isTimeTravelActive ? 'Time Travel: Ancient Mode' : 'Switch to Ancient Mode'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {selectedStateId && selectedStateData && (
                    <motion.div
                        initial={{ opacity: 0, y: "100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-40 bg-white overflow-y-auto"
                    >
                        {/* Expanded View Content */}
                        <div className="relative">
                            {/* Hero Image */}
                            <div className="h-[60vh] w-full relative">
                                <img
                                    src={selectedStateData.heroImage}
                                    alt={selectedStateData.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                <button
                                    onClick={() => setSelectedStateId(null)}
                                    className="absolute top-6 right-6 p-2 bg-white/20 backdrop-blur hover:bg-white/40 rounded-full text-white transition-colors"
                                >
                                    <X size={32} />
                                </button>

                                <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-white">
                                    <motion.h2
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-6xl md:text-8xl font-serif font-bold mb-4"
                                    >
                                        {selectedStateData.name}
                                    </motion.h2>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="flex flex-wrap gap-6 text-lg md:text-xl font-light opacity-90"
                                    >
                                        <p>Capital: <span className="font-semibold">{selectedStateData.capital}</span></p>
                                        <div className="w-px h-6 bg-white/50 hidden md:block" />
                                        <p>Population: <span className="font-semibold">{selectedStateData.population}</span></p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Content Sections */}
                            <div className="max-w-7xl mx-auto px-4 py-16 space-y-24">
                                <div className="grid md:grid-cols-2 gap-12 items-center">
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-center">
                                            <span className="text-saffron font-bold tracking-widest uppercase text-sm">Overview</span>
                                            <Link
                                                to={`/state/${selectedStateId}`}
                                                className="px-6 py-2 bg-navy text-white rounded-full font-bold hover:bg-navy/80 transition-all shadow-md transform hover:scale-105"
                                            >
                                                Explore Full Details →
                                            </Link>
                                        </div>
                                        <p className="text-xl md:text-2xl leading-relaxed text-gray-700 font-serif">
                                            {selectedStateData.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedStateData.majorCities?.map((city, idx) => (
                                                <span key={idx} className="flex items-center gap-1 px-3 py-1 bg-stone-100 rounded-lg text-sm text-stone-600">
                                                    <MapPin size={14} className="text-saffron" /> {city}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-stone-200 translate-y-8">
                                            <img src={selectedStateData.sections[0]?.image} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="" />
                                        </div>
                                        <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-stone-200">
                                            <img src={selectedStateData.sections[1]?.image} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="" />
                                        </div>
                                    </div>
                                </div>

                                {/* Districts Section */}
                                <div className="space-y-8">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center text-emerald">
                                            <MapPin size={24} />
                                        </div>
                                        <h3 className="text-4xl font-serif font-bold text-navy">Districts ({selectedStateData.districts?.length || 0})</h3>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                                        {selectedStateData.districts?.map((district, idx) => (
                                            <Link 
                                                key={idx} 
                                                to={`/district/${district.replace(/\s+/g, '-')}`}
                                                className="group relative px-4 py-3 bg-white border-2 border-stone-100 rounded-2xl text-sm text-stone-700 hover:border-emerald-500 hover:text-emerald-700 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center gap-2 text-center"
                                            >
                                                <div className="absolute top-0 right-0 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Sparkles size={8} className="text-emerald-500" />
                                                </div>
                                                <span className="font-bold">{district}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {/* Full Sections */}
                                <div className="space-y-24">
                                    {selectedStateData.sections.map((section, index) => {
                                        const isEven = index % 2 === 0;
                                        return (
                                            <motion.div
                                                key={section.id}
                                                initial={{ opacity: 0, y: 50 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true, margin: "-100px" }}
                                                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
                                            >
                                                <div className="flex-1 w-full aspect-video md:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                                                    <img src={section.image} alt={section.title} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1 space-y-6">
                                                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-saffron mb-4">
                                                        <section.icon size={24} />
                                                    </div>
                                                    <h3 className="text-4xl font-serif font-bold text-navy">{section.title}</h3>
                                                    <p className="text-lg text-gray-600 leading-relaxed">{section.content}</p>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Global Features */}
            {!selectedStateId && (
                <div className="fixed bottom-24 left-6 z-50 flex flex-col gap-4">
                    <div className="p-4 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-saffron/20 max-w-xs">
                        <div className="flex items-center gap-2 mb-2">
                            <Clock size={18} className="text-saffron" />
                            <span className="text-xs font-bold uppercase tracking-wider text-navy">Time Travel Active</span>
                        </div>
                        <p className="text-[10px] text-gray-500 italic">Select a state to see its historic legacy from the Mauryan and Mughal eras.</p>
                    </div>
                </div>
            )}

            {selectedStateId && selectedStateData && (
                <SoundOfIndia stateId={selectedStateId} stateName={selectedStateData.name} />
            )}
        </div>
    );
};

export default InteractiveMapPage;
