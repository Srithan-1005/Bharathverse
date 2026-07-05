import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { apiCall, db } from '../utils/api';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const trimmedEmail = email.trim();
            const { user, session } = await apiCall('/auth/login', 'POST', { email: trimmedEmail, password });
            if (session && user) {
                localStorage.setItem('token', session.access_token);

                // Fetch profile to get role
                let role = 'user';
                try {
                    const profile = await db.getProfile(user.id);
                    if (profile?.role) role = profile.role;
                } catch (_) { /* profile may not exist yet */ }

                localStorage.setItem('user', JSON.stringify({
                    id: user.id,
                    email: user.email,
                    name: user.user_metadata?.full_name || user.email,
                    username: user.user_metadata?.username || user.email?.split('@')[0],
                    role,
                    ...user.user_metadata
                }));
                if (role === 'admin') {
                    navigate('/admin');
                } else {
                    navigate('/');
                }
            } else {
                throw new Error('Authentication failed: No session returned');
            }
        } catch (err: any) {
            const msg = err.message || 'Login failed';
            if (msg.toLowerCase().includes('email not confirmed')) {
                setError('Your email is not confirmed yet. Please check your inbox for a confirmation link, or delete your account in Supabase and re-register with email confirmation disabled.');
            } else {
                setError(msg);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-saffron/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald/10 rounded-full blur-[120px] pointer-events-none"></div>

            <Navbar />

            <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-md w-full space-y-8 bg-white/[0.03] backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
                    <div className="text-center">
                        <div className="inline-block px-3 py-1 rounded-full bg-saffron/10 text-saffron text-[10px] font-bold tracking-widest uppercase mb-4 border border-saffron/20">
                            Secure Access
                        </div>
                        <h2 className="text-4xl font-serif font-bold text-white tracking-tight">
                            Welcome <span className="text-saffron italic">Back</span>
                        </h2>
                        <p className="mt-3 text-sm text-gray-400">
                            Continue your cultural journey or{' '}
                            <Link to="/register" className="font-semibold text-saffron hover:text-saffron-dark transition-colors">
                                join the verse
                            </Link>
                        </p>
                    </div>

                    <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-500/10 text-red-400 p-4 rounded-2xl text-sm border border-red-500/20 animate-shake">
                                {error}
                            </div>
                        )}
                        <div className="space-y-4">
                            <div className="group">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1 group-focus-within:text-saffron transition-colors">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    required
                                    className="block w-full px-5 py-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron/50 transition-all sm:text-sm"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div className="group">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1 group-focus-within:text-saffron transition-colors">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    required
                                    className="block w-full px-5 py-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron/50 transition-all sm:text-sm"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-2xl text-white bg-saffron hover:bg-saffron-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#050505] focus:ring-saffron transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Authenticating...
                                    </span>
                                ) : "Sign In to Bharat Verse"}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Login;
