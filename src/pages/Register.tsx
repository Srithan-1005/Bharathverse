import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { apiCall } from '../utils/api';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [info, setInfo] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setInfo('');
        setIsLoading(true);

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setIsLoading(false);
            return;
        }

        try {
            const trimmedEmail = formData.email.trim();
            const { user, session } = await apiCall('/auth/register', 'POST', {
                name: formData.name.trim(),
                email: trimmedEmail,
                password: formData.password,
                username: trimmedEmail.split('@')[0]
            });

            if (session && user) {
                // Email confirmation disabled — auto login
                localStorage.setItem('token', session.access_token);
                localStorage.setItem('user', JSON.stringify({
                    id: user.id,
                    email: user.email,
                    name: user.user_metadata?.full_name || user.email,
                    username: user.user_metadata?.username || user.email?.split('@')[0],
                    role: 'user',
                    ...user.user_metadata
                }));
                navigate('/');
            } else if (user && !session) {
                // Email confirmation is enabled — tell user
                setInfo('🎉 Account created! Please check your email and click the confirmation link, then come back and log in.');
            } else {
                throw new Error('Registration failed. Please try again.');
            }
        } catch (err: any) {
            const msg = err.message || 'Registration failed';
            if (msg.toLowerCase().includes('rate limit')) {
                setError('Server rate limit exceeded (max 3 emails/hour on free tier). Please disable "Confirm email" in Supabase Auth settings or try again later.');
            } else if (msg.toLowerCase().includes('invalid email') || msg.toLowerCase().includes('email address is invalid')) {
                setError('Invalid email format or domain blocklisted by Supabase.');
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
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-saffron/10 rounded-full blur-[120px] pointer-events-none"></div>

            <Navbar />

            <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-md w-full space-y-8 bg-white/[0.03] backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
                    <div className="text-center">
                        <div className="inline-block px-3 py-1 rounded-full bg-emerald/10 text-emerald-light text-[10px] font-bold tracking-widest uppercase mb-4 border border-emerald/20">
                            New Account
                        </div>
                        <h2 className="text-4xl font-serif font-bold text-white tracking-tight">
                            Join <span className="text-emerald italic">Bharat Verse</span>
                        </h2>
                        <p className="mt-3 text-sm text-gray-400">
                            Already part of the odyssey?{' '}
                            <Link to="/login" className="font-semibold text-emerald hover:text-green-400 transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>

                    <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                        {info && (
                            <div className="bg-emerald/10 text-emerald-light p-4 rounded-2xl text-sm border border-emerald/20">
                                {info}
                                <Link to="/login" className="block mt-2 font-bold text-emerald underline hover:text-green-400">
                                    → Go to Login
                                </Link>
                            </div>
                        )}
                        {error && (
                            <div className="bg-red-500/10 text-red-400 p-4 rounded-2xl text-sm border border-red-500/20">
                                {error}
                            </div>
                        )}
                        <div className="space-y-4">
                            <div className="group">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1 group-focus-within:text-emerald transition-colors">
                                    Full Name
                                </label>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    className="block w-full px-5 py-3.5 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all sm:text-sm"
                                    placeholder="Arjun Singh"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="group">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1 group-focus-within:text-emerald transition-colors">
                                    Email Address
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="block w-full px-5 py-3.5 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all sm:text-sm"
                                    placeholder="arjun@culture.in"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1 group-focus-within:text-emerald transition-colors">
                                        Password
                                    </label>
                                    <input
                                        name="password"
                                        type="password"
                                        required
                                        className="block w-full px-5 py-3.5 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all sm:text-sm"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1 group-focus-within:text-emerald transition-colors">
                                        Confirm
                                    </label>
                                    <input
                                        name="confirmPassword"
                                        type="password"
                                        required
                                        className="block w-full px-5 py-3.5 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all sm:text-sm"
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-2xl text-white bg-emerald hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#050505] focus:ring-emerald transition-all disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Creating Account...
                                    </span>
                                ) : "Start Your Journey"}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Register;
