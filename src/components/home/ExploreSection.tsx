import { ArrowRight, Palette, Utensils, MapPin, Landmark, Sparkles, Globe, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const categories = [
    {
        id: 'culture',
        title: 'Culture & Traditions',
        description: 'Dive into the vibrant festivals, dance forms, and art that define our identity.',
        icon: <Palette className="w-8 h-8 text-saffron" />,
        link: '/explore/culture',
        color: 'from-orange-50/50 to-white',
        borderColor: 'border-orange-100',
        accent: 'bg-saffron/10'
    },
    {
        id: 'tourism',
        title: 'Tourism & Travel',
        description: 'Explore majestic landscapes, from the snowy Himalayas to the Kerala backwaters.',
        icon: <MapPin className="w-8 h-8 text-emerald-600" />,
        link: '/explore/tourism',
        color: 'from-emerald-50/50 to-white',
        borderColor: 'border-emerald-100',
        accent: 'bg-emerald-100'
    },
    {
        id: 'food',
        title: 'Food & Cuisine',
        description: 'Savor the diverse flavors of India, from spicy street food to royal delicacies.',
        icon: <Utensils className="w-8 h-8 text-amber-600" />,
        link: '/explore/food',
        color: 'from-amber-50/50 to-white',
        borderColor: 'border-amber-100',
        accent: 'bg-amber-100'
    },
    {
        id: 'history',
        title: 'History & Heritage',
        description: 'Walk through time visiting ancient monuments, forts, and UNESCO heritage sites.',
        icon: <Landmark className="w-8 h-8 text-indigo-600" />,
        link: '/explore/history',
        color: 'from-indigo-50/50 to-white',
        borderColor: 'border-indigo-100',
        accent: 'bg-indigo-100'
    }
];

const ExploreSection = () => {
    return (
        <section className="py-32 px-6 relative overflow-hidden bg-[#FDFCF8]">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
                    <div className="space-y-6 max-w-2xl text-left">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-navy/5 text-navy text-[10px] font-black uppercase tracking-[0.2em] border border-navy/10"
                        >
                            <Globe size={14} className="text-saffron" /> The Cultural Map
                        </motion.div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-serif font-black text-navy leading-tight"
                        >
                            Explore <span className="text-saffron italic">Bharat</span>
                        </motion.h2>
                        <p className="text-gray-500 font-medium text-lg leading-relaxed italic">
                            Experience the soul of India through our heritage portals.
                        </p>
                    </div>
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-navy/40">
                         <Compass className="animate-spin-slow" size={20} /> Scroll to Discover
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link
                                to={category.link}
                                className={`group relative p-10 h-full rounded-[3rem] border-2 ${category.borderColor} bg-gradient-to-br ${category.color} shadow-lg hover:shadow-2xl transition-all duration-700 flex flex-col justify-between overflow-hidden hover:-translate-y-3 block`}
                            >
                                {/* Decorative circle */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/40 rounded-full blur-2xl group-hover:bg-saffron/10 transition-colors duration-700"></div>
                                
                                <div className="relative z-10 space-y-8">
                                    <div className={`w-16 h-16 rounded-2xl ${category.accent} flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-700`}>
                                        {category.icon}
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-serif font-black text-navy leading-tight group-hover:text-saffron transition-colors">
                                            {category.title}
                                        </h3>
                                        <p className="text-gray-500 leading-relaxed text-sm font-medium opacity-80 italic">
                                            {category.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="relative z-10 pt-10 flex items-center justify-between border-t border-gray-100 mt-6 group-hover:border-saffron/20 transition-colors">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-navy/40 group-hover:text-saffron transition-colors">Portals</span>
                                    <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-navy group-hover:bg-saffron group-hover:text-white transition-all transform group-hover:translate-x-2">
                                        <ArrowRight size={18} />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Integration Bar */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 p-8 rounded-[3rem] bg-navy/5 border border-navy/5 flex flex-col md:flex-row items-center justify-between gap-10"
                >
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center text-saffron">
                            <Sparkles size={28} />
                        </div>
                        <div>
                            <h4 className="text-xl font-serif font-black text-navy">AI-Native Experience</h4>
                            <p className="text-sm text-gray-400 font-medium tracking-tight">Our cultural data is updated in real-time through the Bharat Core.</p>
                        </div>
                    </div>
                    <div className="flex -space-x-4">
                        {[1,2,3,4].map(i => (
                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                                <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                            </div>
                        ))}
                        <div className="w-10 h-10 rounded-full bg-saffron flex items-center justify-center text-[10px] font-black text-white border-2 border-white">+1k</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ExploreSection;
