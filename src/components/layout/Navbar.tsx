import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Map as MapIcon, Home, Search, Sparkles, Compass, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import { statesData } from '../../data/statesData';
import { districtsData } from '../../data/districtsData';
import { supabase } from '../../lib/supabase';
import { db } from '../../utils/api';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [unreadCount, setUnreadCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        // Get current session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            if (session?.user) loadProfile(session.user.id);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            if (session?.user) {
                loadProfile(session.user.id);
            } else {
                setProfile(null);
                setUnreadCount(0);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const loadProfile = async (userId: string) => {
        try {
            const p = await db.getProfile(userId);
            setProfile(p);
            const count = await db.getUnreadCount(userId);
            setUnreadCount(count);
        } catch { /* silent */ }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();

            const stateMatch = Object.keys(statesData).find(key =>
                (statesData as any)[key].name.toLowerCase() === query || key.toLowerCase() === query
            );
            if (stateMatch) { navigate(`/state/${stateMatch}`); setSearchQuery(''); setIsOpen(false); return; }

            const districtMatch = Object.keys(districtsData).find(key =>
                (districtsData as any)[key].name.toLowerCase() === query || key.toLowerCase() === query
            );
            if (districtMatch) { navigate(`/district/${districtMatch}`); setSearchQuery(''); setIsOpen(false); return; }
        }
    };

    const initial = profile?.full_name?.charAt(0) || profile?.username?.charAt(0) || 'U';

    return (
        <nav className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl shadow-sm border-b border-orange-100/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-saffron to-orange-500 flex items-center justify-center text-white font-black text-xl shadow-lg transform -rotate-3 hover:rotate-0 transition-transform">
                            BV
                        </div>
                        <Link to="/" className="text-2xl font-serif font-bold text-navy hover:text-saffron transition-colors tracking-tight">
                            Bharat Verse
                        </Link>
                    </div>

                    {/* AI Smart Search */}
                    <div className="hidden lg:flex flex-1 max-w-md mx-8">
                        <form onSubmit={handleSearch} className="relative w-full group">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search culture, history, or states..."
                                className="w-full bg-stone-100/50 border border-stone-200 rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-saffron/20 focus:border-saffron/50 transition-all placeholder:text-stone-400 group-hover:bg-white"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-saffron transition-colors" size={18} />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-0.5 bg-saffron/10 text-saffron rounded-md text-[10px] font-bold">
                                <span className="flex items-center gap-1"><Sparkles size={10} /> AI</span>
                            </div>
                        </form>
                    </div>

                    <div className="hidden md:flex space-x-8 items-center">
                        <NavLink to="/" icon={<Home size={18} />} text="Home" />
                        <NavLink to="/map" icon={<MapIcon size={18} />} text="Explore Map" />
                        <NavLink to="/hidden" icon={<Compass size={18} />} text="Hidden India" />
                        <div className="h-6 w-[1px] bg-stone-200"></div>
                        <NavLink to="/play" text="Games" />

                        {user ? (
                            <div className="flex items-center gap-4">
                                {/* Notification Bell */}
                                <Link to="/notifications" className="relative p-2 text-gray-500 hover:text-saffron transition-colors">
                                    <Bell size={20} />
                                    {unreadCount > 0 && (
                                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                                            {unreadCount > 9 ? '9+' : unreadCount}
                                        </span>
                                    )}
                                </Link>

                                {profile?.role === 'admin' && (
                                    <Link to="/admin" className="text-sm font-bold bg-navy text-white px-4 py-1.5 rounded-full hover:bg-blue-900 transition-all">
                                        Admin
                                    </Link>
                                )}
                                <Link
                                    to="/profile"
                                    className="flex items-center gap-2 bg-saffron/10 text-saffron px-4 py-2 rounded-full hover:bg-saffron hover:text-white transition-all shadow-sm font-bold border border-saffron/20"
                                >
                                    <div className="w-6 h-6 bg-saffron text-white rounded-full flex items-center justify-center text-[10px]">
                                        {initial}
                                    </div>
                                    {profile?.username || 'Profile'}
                                </Link>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="bg-saffron text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-all shadow-md font-bold tracking-wide"
                            >
                                Login
                            </Link>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-2xl animate-fade-in-down">
                    <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col">
                        <MobileNavLink to="/" text="Home" onClick={() => setIsOpen(false)} />
                        <MobileNavLink to="/map" text="Interactive Map" onClick={() => setIsOpen(false)} />
                        <MobileNavLink to="/quiz" text="Bharath Brainiac Quiz" onClick={() => setIsOpen(false)} />
                        <MobileNavLink to="/play" text="Culture Play Hub" onClick={() => setIsOpen(false)} />
                        <MobileNavLink to="/contribute" text="Submit Knowledge" onClick={() => setIsOpen(false)} />

                        <div className="h-px bg-gray-100 my-2"></div>

                        {user ? (
                            <>
                                <MobileNavLink to="/profile" text="My Profile" onClick={() => setIsOpen(false)} />
                                {profile?.role === 'admin' && <MobileNavLink to="/admin" text="Moderation Dashboard" onClick={() => setIsOpen(false)} />}
                            </>
                        ) : (
                            <Link
                                to="/login"
                                className="block w-full text-center mt-4 bg-saffron text-white py-3 rounded-xl font-bold shadow-lg"
                                onClick={() => setIsOpen(false)}
                            >
                                Get Started
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

const NavLink = ({ to, text, icon }: { to: string, text: string, icon?: React.ReactNode }) => (
    <Link to={to} className="flex items-center gap-1.5 text-gray-700 hover:text-saffron font-medium transition-colors">
        {icon}
        <span>{text}</span>
    </Link>
);

const MobileNavLink = ({ to, text, onClick }: { to: string, text: string, onClick: () => void }) => (
    <Link
        to={to}
        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-saffron hover:bg-orange-50 rounded-md"
        onClick={onClick}
    >
        {text}
    </Link>
);

export default Navbar;
