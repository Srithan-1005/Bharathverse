import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { User, MapPin, LogOut, Zap, Trophy, ShieldCheck, Calendar, Star, ChevronRight, Target, Flame, Medal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import React from 'react';
import { supabase } from '../lib/supabase';

// Level configuration with titles and descriptions
const LEVEL_CONFIG = [
    { minLevel: 1, maxLevel: 3, title: 'Arambhak', color: 'text-stone-400', desc: 'The Journey Begins' },
    { minLevel: 4, maxLevel: 7, title: 'Anveshak', color: 'text-emerald-500', desc: 'Cultural Explorer' },
    { minLevel: 8, maxLevel: 12, title: 'Vidvan', color: 'text-blue-500', desc: 'Learned Scholar' },
    { minLevel: 13, maxLevel: 19, title: 'Rishi', color: 'text-indigo-600', desc: 'Spiritual Sage' },
    { minLevel: 20, maxLevel: 999, title: 'Bharat Ratna', color: 'text-saffron', desc: 'Jewel of the Nation' }
];

const ALL_BADGES = [
    { id: 'first_quiz', name: 'Brainiac', icon: <Medal size={20} />, desc: 'First quiz completed' },
    { id: 'history_buff', name: 'Historian', icon: <Calendar size={20} />, desc: '3 History quizzes' },
    { id: 'foodie', name: 'Rasika', icon: <Star size={20} />, desc: 'Food & Culture expert' },
    { id: 'contributor', name: 'Scribe', icon: <MapPin size={20} />, desc: 'First contribution' },
    { id: 'perfect_score', name: 'Achiever', icon: <Trophy size={20} />, desc: '100% in any quiz' },
    { id: 'streak', name: 'Devotee', icon: <Flame size={20} />, desc: '7 Day Streak' }
];

const Profile = () => {
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const storedUser = localStorage.getItem('user');
                if (!storedUser) {
                    navigate('/login');
                    return;
                }

                const user = JSON.parse(storedUser);
                const { db } = await import('../utils/api');
                const [profile, scores, contributions] = await Promise.all([
                    db.getProfile(user.id).catch(() => user),
                    db.getUserScores(user.id).catch(() => []),
                    db.getUserContributions(user.id).catch(() => [])
                ]);

                setUserData({
                    ...user,
                    ...profile,
                    quizScores: scores,
                    contributions: contributions
                });
            } catch (err: any) {
                console.error(err.message || 'Failed to load profile');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-stone-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-saffron"></div>
        </div>
    );

    if (!userData) return null;

    const currentLevel = userData.level || 1;
    const currentTitle = LEVEL_CONFIG.find(c => currentLevel >= c.minLevel && currentLevel <= c.maxLevel) || LEVEL_CONFIG[0];
    const xpTowardsNextLevel = (userData.xp_points || 0) % 1000;
    const xpNeededForNext = 1000 - xpTowardsNextLevel;

    return (
        <div className="min-h-screen flex flex-col bg-stone-50">
            <Navbar />
            <main className="max-w-6xl mx-auto px-4 py-12 w-full flex-grow space-y-8">
                
                {/* Profile Header Card */}
                <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-orange-50 relative">
                    <div className="bg-gradient-to-br from-navy via-indigo-900 to-black p-12 text-white relative overflow-hidden">
                        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                            <motion.div 
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="relative group"
                            >
                                <div className="w-44 h-44 bg-white/10 backdrop-blur-2xl rounded-[3rem] flex items-center justify-center border-2 border-white/20 shadow-2xl overflow-hidden">
                                    <User size={90} className="text-white/80 group-hover:scale-110 transition-transform" />
                                </div>
                                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-saffron rounded-3xl flex flex-col items-center justify-center text-white shadow-xl border-4 border-navy">
                                    <span className="text-[10px] font-black uppercase opacity-60">Lvl</span>
                                    <span className="text-2xl font-black">{currentLevel}</span>
                                </div>
                            </motion.div>
                            
                            <div className="text-center md:text-left flex-grow space-y-6">
                                <div className="space-y-1">
                                    <h1 className="text-6xl font-serif font-bold tracking-tight">{userData.name}</h1>
                                    <div className="flex items-center justify-center md:justify-start gap-3">
                                        <span className={`text-xl font-black uppercase tracking-widest ${currentTitle.color}`}>{currentTitle.title}</span>
                                        <div className="h-4 w-px bg-white/20"></div>
                                        <span className="text-white/60 font-medium italic">{currentTitle.desc}</span>
                                    </div>
                                </div>
                                
                                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                    <StatCard label="Total Discovery XP" value={userData.xp_points || 0} icon={<Zap size={16} className="text-saffron fill-saffron" />} />
                                    <StatCard label="Quest Ranking" value="#4,120" icon={<Star size={16} className="text-saffron fill-saffron" />} />
                                    <StatCard label="Contributions" value={userData.contributions?.length || 0} icon={<MapPin size={16} className="text-emerald-400" />} />
                                </div>

                                {/* Progress Visual */}
                                <div className="max-w-xl space-y-3 pt-4">
                                    <div className="flex justify-between items-end">
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Next Milestone</p>
                                            <h4 className="text-sm font-bold text-white flex items-center gap-2">
                                                <Target size={14} className="text-saffron" /> Reach Level {currentLevel + 1}
                                            </h4>
                                        </div>
                                        <span className="text-xs font-black text-white/80">{xpTowardsNextLevel}/1000 XP</span>
                                    </div>
                                    <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden border border-white/5 p-1">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${xpTowardsNextLevel / 10}%` }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-saffron to-orange-500 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                                        />
                                    </div>
                                    <p className="text-[10px] text-white/40 italic">Need {xpNeededForNext} more XP to unlock the next cultural title.</p>
                                </div>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="md:self-start bg-white/5 hover:bg-red-500/20 text-white/60 hover:text-white px-8 py-3 rounded-2xl border border-white/10 hover:border-red-500/30 transition-all text-xs font-black flex items-center gap-2 uppercase tracking-widest"
                            >
                                <LogOut size={16} /> Sign Out
                            </button>
                        </div>
                        {/* Abstract Blooms */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-saffron/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[100px]"></div>
                    </div>

                    <div className="p-12">
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                            
                            {/* Left Column: Badges & Social */}
                            <div className="lg:col-span-1 space-y-10">
                                <div className="space-y-6">
                                    <h3 className="text-2xl font-serif font-bold text-navy flex items-center gap-3">
                                        <Trophy className="text-saffron" /> Achievements
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        {ALL_BADGES.map((badge) => {
                                            const earnedBadges = userData.badges || [];
                                            const isEarned = earnedBadges.some((b: any) => 
                                                typeof b === 'string' ? b === badge.id : b?.id === badge.id
                                            );
                                            return (
                                                <motion.div 
                                                    key={badge.id}
                                                    whileHover={{ scale: 1.05 }}
                                                    className={`p-4 rounded-3xl border flex flex-col items-center text-center gap-2 transition-all ${isEarned ? 'bg-saffron/5 border-saffron/20' : 'bg-stone-50 border-stone-100 opacity-40 grayscale'}`}
                                                >
                                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isEarned ? 'bg-saffron text-white shadow-lg' : 'bg-stone-200 text-stone-500'}`}>
                                                        {badge.icon}
                                                    </div>
                                                    <span className="text-[10px] font-black uppercase text-navy tracking-tight">{badge.name}</span>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="p-6 bg-navy rounded-3xl text-white space-y-4 shadow-xl">
                                    <h4 className="font-serif font-bold text-lg flex items-center gap-2">
                                        <Medal className="text-saffron" size={20} /> Pro Tip
                                    </h4>
                                    <p className="text-xs text-white/60 leading-relaxed">
                                        Contribute 3 more facts about your home state to earn the <span className="text-saffron font-bold">Local Legend</span> badge!
                                    </p>
                                    <button onClick={() => navigate('/contribute')} className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                                        Add Contribution
                                    </button>
                                </div>
                            </div>

                            {/* Main Column: Histories */}
                            <div className="lg:col-span-3 space-y-16">
                                
                                {/* Quiz History */}
                                <section className="space-y-8">
                                    <div className="flex justify-between items-end border-b border-stone-100 pb-4">
                                        <div className="space-y-1">
                                            <h2 className="text-3xl font-serif font-bold text-navy">Knowledge Journey</h2>
                                            <p className="text-sm text-stone-400">Your recent mastery assessments and quiz performance.</p>
                                        </div>
                                        <button onClick={() => navigate('/quiz')} className="px-6 py-2 bg-stone-50 hover:bg-stone-100 rounded-full text-xs font-black text-navy transition-all border border-stone-200">
                                            Attempt New Quiz
                                        </button>
                                    </div>

                                    {userData.quizScores?.length > 0 ? (
                                        <div className="grid md:grid-cols-2 gap-6">
                                            {userData.quizScores.map((score: any, idx: number) => {
                                                const percentage = Math.round((score.score / score.total) * 100);
                                                return (
                                                    <motion.div 
                                                        key={idx} 
                                                        whileHover={{ y: -5 }}
                                                        className="bg-white p-6 rounded-[2.5rem] border border-stone-100 shadow-sm hover:shadow-xl transition-all group"
                                                    >
                                                        <div className="flex justify-between items-start mb-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${percentage >= 80 ? 'bg-emerald-100 text-emerald-600' : 'bg-saffron/10 text-saffron'}`}>
                                                                    <Medal size={24} />
                                                                </div>
                                                                <div>
                                                                    <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">{score.state_id}</p>
                                                                    <h4 className="font-bold text-navy text-lg">{score.state_id} Specialist</h4>
                                                                </div>
                                                            </div>
                                                            <div className="text-right">
                                                                <span className="text-3xl font-black text-navy">{percentage}%</span>
                                                            </div>
                                                        </div>
                                                        <div className="space-y-3">
                                                            <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                                                                <div className={`h-full rounded-full ${percentage >= 80 ? 'bg-emerald-500' : 'bg-saffron'}`} style={{ width: `${percentage}%` }}></div>
                                                            </div>
                                                            <div className="flex justify-between items-center text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                                                                <span>{score.score} / {score.total} Correct</span>
                                                                <span className="flex items-center gap-1"><Calendar size={10} /> {new Date(score.created_at).toLocaleDateString()}</span>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <EmptyHistory icon={<ShieldCheck />} message="Your knowledge journey is just beginning." action={() => navigate('/quiz')} actionLabel="Start Quiz" />
                                    )}
                                </section>

                                {/* Contribution History */}
                                <section className="space-y-8">
                                    <div className="flex justify-between items-end border-b border-stone-100 pb-4">
                                        <div className="space-y-1">
                                            <h2 className="text-3xl font-serif font-bold text-navy">Contribution Archive</h2>
                                            <p className="text-sm text-stone-400">Tracking your impact on the cultural expansion of Bharat Verse.</p>
                                        </div>
                                    </div>

                                    {userData.contributions?.length > 0 ? (
                                        <div className="space-y-4">
                                            {userData.contributions.map((item: any, idx: number) => (
                                                <div key={idx} className="bg-stone-50/50 p-6 rounded-[2rem] border border-stone-100 flex flex-col md:flex-row md:items-center gap-6 hover:bg-white hover:shadow-md transition-all">
                                                    <div className={`w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center ${item.status === 'approved' ? 'bg-emerald-500 text-white' : 'bg-orange-500 text-white'}`}>
                                                        <Star size={24} />
                                                    </div>
                                                    <div className="flex-grow space-y-1">
                                                        <div className="flex items-center gap-3">
                                                            <h4 className="font-bold text-navy text-xl">{item.title}</h4>
                                                            <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${item.status === 'approved' ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
                                                                {item.status}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-stone-500 line-clamp-1 italic">"{item.content}"</p>
                                                        <div className="flex items-center gap-4 text-[10px] font-bold text-stone-400 uppercase tracking-widest pt-1">
                                                            <span className="flex items-center gap-1"><MapPin size={10} /> {item.state_id}</span>
                                                            <span className="flex items-center gap-1"><Medal size={10} /> {item.category || 'General'}</span>
                                                            <span className="flex items-center gap-1"><Calendar size={10} /> {new Date(item.created_at).toLocaleDateString()}</span>
                                                        </div>
                                                    </div>
                                                    <div className="md:text-right flex-shrink-0">
                                                        <button className="p-3 hover:bg-stone-100 rounded-full text-stone-300 hover:text-navy transition-colors">
                                                            <ChevronRight size={20} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <EmptyHistory icon={<Medal />} message="Help us map the unseen corners of India." action={() => navigate('/contribute')} actionLabel="Share Knowledge" />
                                    )}
                                </section>

                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

const StatCard = ({ label, value, icon }: { label: string, value: string | number, icon: React.ReactNode }) => (
    <div className="bg-white/5 backdrop-blur-xl py-3 px-6 rounded-2xl border border-white/10 flex flex-col group hover:bg-white/10 transition-colors">
        <span className="text-[10px] uppercase font-black text-white/40 tracking-widest mb-1">{label}</span>
        <span className="text-2xl font-black text-white flex items-center gap-2">
            {value} {icon}
        </span>
    </div>
);

const EmptyHistory = ({ icon, message, action, actionLabel }: { icon: any, message: string, action: () => void, actionLabel: string }) => (
    <div className="bg-stone-50 p-20 rounded-[3rem] border border-dashed border-stone-200 text-center flex flex-col items-center gap-4">
        <div className="text-stone-200">
            {React.cloneElement(icon, { size: 60 })}
        </div>
        <p className="text-stone-400 font-serif text-xl">{message}</p>
        <button onClick={action} className="mt-4 px-8 py-3 bg-navy text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
            {actionLabel}
        </button>
    </div>
);

export default Profile;
