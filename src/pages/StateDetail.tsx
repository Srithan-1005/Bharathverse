import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { MapPin, Users, Globe, ChevronRight, User, Tag, Clock } from 'lucide-react';
import { statesData } from '../data/statesData';
import { db } from '../utils/api';
import type { StateData } from '../data/statesData';
import { motion, AnimatePresence } from 'framer-motion';

const StateDetail = () => {
    const { stateId } = useParams<{ stateId: string }>();
    const [state, setState] = useState<StateData | null>(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [communityContributions, setCommunityContributions] = useState<any[]>([]);
    const [loadingCommunity, setLoadingCommunity] = useState(true);

    useEffect(() => {
        if (stateId && statesData[stateId]) {
            setState(statesData[stateId]);
        } else {
            // Fallback for demo if state not in limited mock data
            // In real app this would be a 404 or fetch from API
            setState(statesData['rajasthan']); // Default fallback
        }
        
        // Fetch community contributions
        const fetchContributions = async () => {
            setLoadingCommunity(true);
            try {
                const targetState = stateId ? stateId.toLowerCase().replace('-', ' ') : 'rajasthan';
                const contributions = await db.getApprovedContributionsByState(targetState);
                setCommunityContributions(contributions || []);
            } catch (err) {
                console.error('Failed to load contributions:', err);
            } finally {
                setLoadingCommunity(false);
            }
        };

        fetchContributions();
        window.scrollTo(0, 0);
    }, [stateId]);

    if (!state) return <div className="h-screen flex items-center justify-center">Loading...</div>;

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'districts', label: 'Districts' },
        ...state.sections.map(s => ({ id: s.id, label: s.title })),
        { id: 'community', label: 'Community' }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-stone-50">
            <Navbar />

            {/* Hero Section */}
            <header className="relative h-[60vh] flex items-end justify-start pb-20 px-4 sm:px-10 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={state.heroImage}
                        alt={state.name}
                        className="w-full h-full object-cover transition-transform duration-1000 md:hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl w-full mx-auto animate-fade-in-up">
                    <div className="flex items-center gap-2 text-saffron font-bold uppercase tracking-widest mb-4">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <ChevronRight size={16} />
                        <Link to="/map" className="hover:text-white transition-colors">Map</Link>
                        <ChevronRight size={16} />
                        <span>{state.name}</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 drop-shadow-lg">
                        {state.name}
                    </h1>
                    <div className="flex flex-wrap gap-8 text-white/90 font-medium text-lg">
                        <div className="flex items-center gap-2">
                            <MapPin className="text-saffron" /> Capital: {state.capital}
                        </div>
                        <div className="flex items-center gap-2">
                            <Globe className="text-emerald" /> Language: {state.language}
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="text-saffron" /> Pop: {state.population}
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-grow relative z-20 -mt-10">
                {/* Tabs Navigation */}
                <div className="bg-white rounded-xl shadow-lg p-2 mb-8 flex flex-wrap gap-2 sticky top-20 z-30 border border-gray-100">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 flex-1 sm:flex-none ${activeTab === tab.id
                                ? 'bg-navy text-white shadow-md transform scale-105'
                                : 'hover:bg-gray-100 text-gray-600'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="min-h-[500px]">
                    <AnimatePresence mode="wait">
                        {activeTab === 'overview' ? (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border-t-4 border-saffron"
                            >
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">About {state.name}</h2>
                                <p className="text-xl text-gray-700 leading-relaxed mb-8 columns-1 md:columns-2 gap-12 text-justify">
                                    {state.description}
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                                    <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                                        <h3 className="font-bold text-navy mb-2">Heritage</h3>
                                        <p className="text-sm text-gray-600">Rich history dating back centuries with architectural marvels.</p>
                                    </div>
                                    <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                                        <h3 className="font-bold text-navy mb-2">Nature</h3>
                                        <p className="text-sm text-gray-600">Diverse wildlife sanctuaries and breathtaking landscapes.</p>
                                    </div>
                                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                                        <h3 className="font-bold text-navy mb-2">Cuisine</h3>
                                        <p className="text-sm text-gray-600">Unique flavor palette influenced by local agriculture and traditions.</p>
                                    </div>
                                </div>
                            </motion.div>
                        ) : activeTab === 'districts' ? (
                            <motion.div
                                key="districts"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border-t-4 border-emerald"
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 bg-emerald/10 rounded-xl text-emerald">
                                        <MapPin size={28} />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-serif font-bold text-navy">Districts of {state.name}</h2>
                                        <p className="text-gray-500">Exploring the administrative heart of the state ({state.districts.length} districts)</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {state.districts.map((district, index) => (
                                        <Link
                                            key={district}
                                            to={`/district/${district.toLowerCase().replace(/\s+/g, '-')}`}
                                            className="group p-4 rounded-xl border border-gray-100 hover:border-emerald/30 hover:bg-emerald/5 hover:shadow-md transition-all flex items-center gap-3"
                                        >
                                    <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-emerald group-hover:text-white flex items-center justify-center text-xs font-bold text-gray-400 transition-colors">
                                                {index + 1}
                                            </div>
                                            <span className="font-medium text-navy group-hover:text-emerald-700 transition-colors">{district}</span>
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        ) : activeTab === 'community' ? (
                            <motion.div
                                key="community"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border-t-4 border-purple-500"
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 bg-purple-500/10 rounded-xl text-purple-600">
                                        <Users size={28} />
                                    </div>
                                    <div className="flex-1 flex justify-between items-end">
                                        <div>
                                            <h2 className="text-3xl font-serif font-bold text-navy">Community Contributions</h2>
                                            <p className="text-gray-500">Discover local knowledge shared by our community.</p>
                                        </div>
                                        <Link to="/contribute" className="text-xs font-black uppercase tracking-widest bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-xl transition-colors">
                                            Add Yours
                                        </Link>
                                    </div>
                                </div>

                                {loadingCommunity ? (
                                    <div className="flex justify-center py-12">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                                    </div>
                                ) : communityContributions.length === 0 ? (
                                    <div className="bg-stone-50 p-12 rounded-2xl text-center border border-dashed border-stone-200">
                                        <Users size={48} className="mx-auto text-stone-300 mb-4" />
                                        <h3 className="text-xl font-bold text-navy mb-2">No contributions yet!</h3>
                                        <p className="text-gray-500 mb-6">Be the first to share a local fact, secret spot, or historical detail about {state.name}.</p>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-6">
                                        {communityContributions.map((contrib) => (
                                            <div key={contrib.id} className="bg-stone-50 p-6 rounded-2xl border border-stone-100 hover:border-purple-500/30 transition-all hover:shadow-md">
                                                <h4 className="text-xl font-bold text-navy mb-3">{contrib.title}</h4>
                                                <p className="text-gray-700 leading-relaxed mb-4">{contrib.content}</p>
                                                <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest pt-4 border-t border-stone-200">
                                                    <span className="flex items-center gap-1 text-purple-600"><User size={12} /> {contrib.profiles?.full_name || contrib.profiles?.username || 'Verified User'}</span>
                                                    <span className="flex items-center gap-1"><Tag size={12} /> {contrib.category}</span>
                                                    <span className="flex items-center gap-1"><Clock size={12} /> {new Date(contrib.created_at).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        ) : (
                            state.sections.filter(s => s.id === activeTab).map(section => (

                                <motion.div
                                    key={section.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row"
                                >
                                    <div className="md:w-1/2 h-64 md:h-auto relative">
                                        <img
                                            src={section.image || state.heroImage}
                                            alt={section.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-navy/10"></div>
                                    </div>
                                    <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
                                        <div className="inline-block p-4 bg-saffron/10 rounded-2xl w-fit mb-6 text-saffron">
                                            <section.icon size={32} />
                                        </div>
                                        <h2 className="text-3xl font-serif font-bold text-navy mb-6">{section.title}</h2>
                                        <p className="text-lg text-gray-600 leading-relaxed mb-6 block">
                                            {section.content}
                                        </p>
                                        <Link
                                            to={`/state/${stateId}/${section.id}`}
                                            className="self-start text-saffron font-bold flex items-center gap-2 hover:gap-4 transition-all"
                                        >
                                            Read More <ChevronRight size={20} />
                                        </Link>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default StateDetail;
