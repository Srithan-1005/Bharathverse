import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    MapPin, Calendar, Clock, CreditCard, Utensils, Plane, 
    ShieldCheck, Users, Headphones, ChevronLeft, Download, 
    Share2, Mail, Printer, Info, CheckCircle2, Sparkles, Globe
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const TravelPlanDetail = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const plan = location.state?.plan;

    const [isBooked, setIsBooked] = React.useState(false);

    useEffect(() => {
        if (!plan) {
            // If no plan is passed, redirect to home
            navigate('/');
        }
        window.scrollTo(0, 0);
    }, [plan, navigate]);

    if (!plan) return null;

    return (
        <div className="min-h-screen bg-[#FDFCF8] flex flex-col">
            <Navbar />

            {/* Premium Hero Banner */}
            <header className="relative h-[60vh] w-full overflow-hidden flex items-end">
                <div className="absolute inset-0 z-0">
                    <img 
                        src={`https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80`} 
                        className="w-full h-full object-cover"
                        alt="Destination"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-[#101820]/60 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full flex flex-col md:flex-row justify-between items-end gap-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6 flex-1"
                    >
                        <div className="flex items-center gap-4">
                            <Link to="/" className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-saffron transition-colors">
                                <ChevronLeft size={20} />
                            </Link>
                            <span className="px-4 py-1 bg-saffron text-navy text-[10px] font-black uppercase tracking-[0.2em] rounded-full">Bharat Yatra Verified Plan</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif font-black text-white leading-tight">
                            {plan.name}
                        </h1>
                        <div className="flex flex-wrap gap-6 text-saffron text-lg font-serif">
                            <span className="flex items-center gap-2"><Clock size={20} /> {plan.duration}</span>
                            <span className="flex items-center gap-2 text-white/80 italic font-sans text-sm tracking-widest"><Globe size={18} /> CULTURALLY CURATED BY AI</span>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-10 rounded-[3rem] shadow-2xl min-w-[320px] border border-stone-100"
                    >
                        <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Total Group Investment</p>
                        <p className="text-5xl font-black text-navy">{plan.cost}</p>
                        <p className="text-xs text-green-600 font-bold mt-4 flex items-center gap-1"><CheckCircle2 size={14} /> Guaranteed Best Rate</p>
                        <div className="mt-8 pt-8 border-t border-gray-100 flex gap-4">
                            <button 
                                onClick={() => setIsBooked(true)}
                                disabled={isBooked}
                                className={`flex-1 py-4 flex items-center justify-center gap-2 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-colors shadow-lg ${isBooked ? 'bg-[#101820] text-emerald-400' : 'bg-navy text-white hover:bg-saffron shadow-navy/20'}`}
                            >
                                {isBooked ? <><CheckCircle2 size={14}/> BOOKED</> : 'Book Package'}
                            </button>
                            <button className="p-4 border border-gray-200 rounded-2xl text-gray-400 hover:text-navy hover:bg-gray-50"><Share2 size={20} /></button>
                        </div>
                    </motion.div>
                </div>
            </header>

            <main className="flex-grow">
                <section className="max-w-7xl mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                        
                        {/* Left Column: Itinerary & Details */}
                        <div className="lg:col-span-8 space-y-20">
                            
                            {/* Key Stats Bar */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                <DetailBox icon={<MapPin />} title="Accommodation" value={plan.accommodation} />
                                <DetailBox icon={<Plane />} title="Transportation" value={plan.transport} />
                                <DetailBox icon={<Utensils />} title="Meal Plan" value={plan.meals} />
                                <DetailBox icon={<ShieldCheck />} title="Service level" value="Premium Guided" />
                            </div>

                            {/* Detailed Timeline */}
                            <div className="space-y-12">
                                <h3 className="text-4xl font-serif font-bold text-navy flex items-center gap-4">
                                    <Calendar className="text-saffron" /> Day-Wise Experience
                                </h3>
                                <div className="relative pl-12 space-y-16 before:absolute before:left-2 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-saffron before:to-transparent">
                                    {plan.itinerary.split('\n').filter((l: string) => l.trim().length > 0).map((line: string, i: number) => (
                                        <motion.div 
                                            key={i} 
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            className="relative"
                                        >
                                            <div className="absolute -left-[52px] top-1 w-10 h-10 bg-white border-2 border-saffron rounded-full flex items-center justify-center text-navy font-bold shadow-md z-10">
                                                {i + 1}
                                            </div>
                                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-50 hover:shadow-xl transition-all duration-500">
                                                <p className="text-lg text-gray-700 leading-relaxed font-medium">
                                                    {line.includes(':') ? (
                                                        <>
                                                            <span className="text-navy font-black block mb-2">{line.split(':')[0]}</span>
                                                            {line.split(':')[1]}
                                                        </>
                                                    ) : line}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Guidance Section */}
                            <div className="bg-navy rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                                <div className="relative z-10 space-y-8">
                                    <h4 className="text-3xl font-serif font-bold flex items-center gap-4">
                                        <Headphones className="text-saffron" /> Bharat Yatra Expert Guidance
                                    </h4>
                                    <p className="text-xl text-blue-100 italic leading-relaxed opacity-90 first-letter:text-5xl first-letter:float-left first-letter:mr-4">
                                        {plan.guidance}
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                                        <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                                            <p className="text-[10px] uppercase font-black tracking-widest text-saffron mb-4 flex items-center gap-2"><Sparkles size={12}/> Pro-Tip</p>
                                            <p className="text-sm">Carry light cottons and comfortable walking shoes. Respect local customs at temple sites.</p>
                                        </div>
                                        <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                                            <p className="text-[10px] uppercase font-black tracking-widest text-saffron mb-4 flex items-center gap-2"><Info size={12}/> Documents</p>
                                            <p className="text-sm">{plan.documents}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Actions & Sidebar */}
                        <div className="lg:col-span-4 space-y-10">
                            <div className="sticky top-32 space-y-10">
                                <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-stone-100 flex flex-col gap-6">
                                    <h4 className="text-2xl font-serif font-bold text-navy">Plan Summary</h4>
                                    <div className="space-y-4">
                                        <SummaryItem label="Travel Mode" value="Private Transport" />
                                        <SummaryItem label="Stay Level" value="Premium Boutique" />
                                        <SummaryItem label="Support" value="24/7 Dedicated" />
                                    </div>
                                    <div className="space-y-4 pt-6 mt-6 border-t border-gray-100">
                                        <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                                            <span className="flex items-center gap-3 text-sm font-bold text-navy"><Download size={18} /> PDF Invoice</span>
                                            <ChevronLeft className="rotate-180" size={16} />
                                        </button>
                                        <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                                            <span className="flex items-center gap-3 text-sm font-bold text-navy"><Printer size={18} /> Print Voucher</span>
                                            <ChevronLeft className="rotate-180" size={16} />
                                        </button>
                                        <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                                            <span className="flex items-center gap-3 text-sm font-bold text-navy"><Mail size={18} /> Email Copy</span>
                                            <ChevronLeft className="rotate-180" size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-saffron p-10 rounded-[3rem] shadow-xl text-navy">
                                    <h4 className="text-2xl font-serif font-bold mb-4">Need Help?</h4>
                                    <p className="text-sm font-medium leading-relaxed mb-8 opacity-80 italic">
                                        "Our local curators are ready to customize this plan just for you. Get on a quick call now."
                                    </p>
                                    <button className="w-full py-4 bg-navy text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-navy transition-all">
                                        Talk to Expert
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

const DetailBox = ({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) => (
    <div className="p-8 bg-white rounded-[2.5rem] shadow-xl border border-stone-50 flex flex-col items-center text-center gap-3 group hover:bg-navy hover:text-white transition-all duration-500">
        <div className="p-4 bg-gray-50 rounded-2xl text-navy group-hover:bg-white/10 group-hover:text-saffron transition-colors">
            {icon}
        </div>
        <div>
            <p className="text-[9px] uppercase font-black tracking-widest text-gray-400 group-hover:text-white/40 mb-1">{title}</p>
            <p className="text-xs font-bold leading-tight">{value}</p>
        </div>
    </div>
);

const SummaryItem = ({ label, value }: { label: string, value: string }) => (
    <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-gray-400">{label}</span>
        <span className="text-navy font-bold">{value}</span>
    </div>
);

export default TravelPlanDetail;
