import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Check, X, FileText, Eye, Clock, MapPin, Tag, User,
    Sparkles, ShieldCheck, AlertTriangle, ChevronDown, Mail,
    CheckCircle2, XCircle, Filter, Gem, RefreshCw
} from 'lucide-react';
import { admin } from '../utils/api';

type Tab = 'contributions' | 'gems';

const AdminDashboard = () => {
    const [contributions, setContributions] = useState<any[]>([]);
    const [hiddenGems, setHiddenGems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState<Tab>('contributions');
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [adminNotes, setAdminNotes] = useState('');
    const [actionLoading, setActionLoading] = useState<number | null>(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [filterStatus, setFilterStatus] = useState<'pending' | 'all'>('pending');
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        const verifyRole = async () => {
            const { data: { user } } = await (await import('../lib/supabase')).supabase.auth.getUser();
            if (user) {
                const { data: profile } = await (await import('../lib/supabase')).supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', user.id)
                    .single();
                
                if (profile?.role !== 'admin') {
                    setError('Access Denied: You do not have the necessary administrative privileges.');
                    return false;
                }
            }
            return true;
        };

        const init = async () => {
            const isAuthorized = await verifyRole();
            if (isAuthorized) {
                fetchData();
            }
        };

        init();
    }, [filterStatus]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await fetchData();
        setTimeout(() => setIsRefreshing(false), 500);
    };

    const fetchData = async () => {
        setLoading(true);
        setError('');
        try {
            const [contribs, gems] = await Promise.all([
                filterStatus === 'pending'
                    ? admin.getPendingContributions()
                    : admin.getAllContributions(),
                admin.getPendingHiddenGems()
            ]);
            setContributions(contribs || []);
            setHiddenGems(gems || []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch data. Make sure you have admin privileges.');
        } finally {
            setLoading(false);
        }
    };

    const showSuccess = (msg: string) => {
        setSuccessMessage(msg);
        setTimeout(() => setSuccessMessage(''), 4000);
    };

    const handleApproveContribution = async (item: any) => {
        setActionLoading(item.id);
        try {
            const approved = await admin.approveContribution(item.id, adminNotes || undefined);

            // Try sending email notification
            const userName = approved?.profiles?.full_name || approved?.profiles?.username || 'Contributor';
            try {
                // Fetch the user's email from profiles (stored on signup)
                const { data: userProfile } = await (await import('../lib/supabase')).supabase
                    .from('profiles')
                    .select('email')
                    .eq('id', item.user_id)
                    .single();

                if (userProfile?.email) {
                    await admin.sendApprovalEmail(
                        userProfile.email,
                        userName,
                        item.title
                    );
                }
            } catch (emailErr) {
                console.warn('Email notification failed (non-critical):', emailErr);
            }

            setContributions(prev => prev.filter(c => c.id !== item.id));
            setExpandedId(null);
            setAdminNotes('');
            showSuccess(`✅ "${item.title}" approved! User notified & awarded 300 XP.`);
        } catch (err: any) {
            alert(err.message || 'Approval failed');
        } finally {
            setActionLoading(null);
        }
    };

    const handleRejectContribution = async (item: any) => {
        setActionLoading(item.id);
        try {
            await admin.rejectContribution(item.id, adminNotes || undefined);
            setContributions(prev => prev.filter(c => c.id !== item.id));
            setExpandedId(null);
            setAdminNotes('');
            showSuccess(`❌ "${item.title}" rejected.`);
        } catch (err: any) {
            alert(err.message || 'Rejection failed');
        } finally {
            setActionLoading(null);
        }
    };

    const handleApproveGem = async (item: any) => {
        setActionLoading(item.id);
        try {
            await admin.approveHiddenGem(item.id);
            setHiddenGems(prev => prev.filter(g => g.id !== item.id));
            showSuccess(`✅ Hidden gem "${item.title}" approved!`);
        } catch (err: any) {
            alert(err.message || 'Approval failed');
        } finally {
            setActionLoading(null);
        }
    };

    const handleRejectGem = async (item: any) => {
        setActionLoading(item.id);
        try {
            await admin.rejectHiddenGem(item.id);
            setHiddenGems(prev => prev.filter(g => g.id !== item.id));
            showSuccess(`❌ Hidden gem "${item.title}" rejected.`);
        } catch (err: any) {
            alert(err.message || 'Rejection failed');
        } finally {
            setActionLoading(null);
        }
    };

    const pendingContribs = contributions.filter(c => c.status === 'pending');
    const pendingGemsCount = hiddenGems.length;

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'approved':
                return <span className="text-[9px] font-black uppercase px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 flex items-center gap-1"><CheckCircle2 size={10} /> Approved</span>;
            case 'rejected':
                return <span className="text-[9px] font-black uppercase px-3 py-1 rounded-full bg-red-100 text-red-700 flex items-center gap-1"><XCircle size={10} /> Rejected</span>;
            default:
                return <span className="text-[9px] font-black uppercase px-3 py-1 rounded-full bg-amber-100 text-amber-700 flex items-center gap-1 animate-pulse"><Clock size={10} /> Pending</span>;
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#0A0A0B] text-white">
            <Navbar />

            {/* Header */}
            <div className="bg-[#121214] border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-saffron/10 rounded-2xl flex items-center justify-center">
                                    <ShieldCheck className="text-saffron" size={24} />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-serif font-black">Admin Dashboard</h1>
                                    <p className="text-gray-500 text-sm">Review and moderate community submissions</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={handleRefresh}
                                disabled={isRefreshing}
                                className={`p-3 bg-white/5 border border-white/10 rounded-2xl text-gray-400 hover:text-saffron transition-all ${isRefreshing ? 'animate-spin' : ''}`}
                                title="Refresh Data"
                            >
                                <motion.div animate={isRefreshing ? { rotate: 360 } : {}}>
                                    <RefreshCw size={20} />
                                </motion.div>
                            </button>
                            <div className="bg-amber-500/10 border border-amber-500/20 px-5 py-3 rounded-2xl flex items-center gap-3">
                                <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                                <span className="font-bold text-amber-400 text-sm">{pendingContribs.length} Contributions</span>
                            </div>
                            <div className="bg-purple-500/10 border border-purple-500/20 px-5 py-3 rounded-2xl flex items-center gap-3">
                                <Gem className="text-purple-400" size={16} />
                                <span className="font-bold text-purple-400 text-sm">{pendingGemsCount} Gems</span>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-2 mt-8">
                        <button
                            onClick={() => setActiveTab('contributions')}
                            className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'contributions' ? 'bg-saffron text-navy' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                        >
                            <FileText size={14} className="inline mr-2" /> Contributions
                        </button>
                        <button
                            onClick={() => setActiveTab('gems')}
                            className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'gems' ? 'bg-purple-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                        >
                            <Gem size={14} className="inline mr-2" /> Hidden Gems
                        </button>

                        {activeTab === 'contributions' && (
                            <div className="ml-auto flex items-center gap-2">
                                <Filter size={14} className="text-gray-500" />
                                <select
                                    value={filterStatus}
                                    onChange={e => setFilterStatus(e.target.value as any)}
                                    className="bg-white/5 border border-white/10 text-white text-xs px-3 py-2 rounded-xl outline-none focus:border-saffron/50"
                                >
                                    <option value="pending">Pending Only</option>
                                    <option value="all">All Submissions</option>
                                </select>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Success Banner */}
            <AnimatePresence>
                {successMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-emerald-500/10 border-b border-emerald-500/20 px-6 py-4 text-center"
                    >
                        <span className="text-emerald-400 font-bold text-sm">{successMessage}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
                {loading ? (
                    <div className="text-center py-32">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-saffron mx-auto" />
                        <p className="mt-6 text-gray-500 font-medium">Loading submissions...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-500/10 border border-red-500/20 p-10 rounded-3xl text-center">
                        <AlertTriangle className="mx-auto text-red-400 mb-4" size={40} />
                        <p className="text-red-400 font-bold">{error}</p>
                    </div>
                ) : (
                    <>
                        {/* ────── CONTRIBUTIONS TAB ────── */}
                        {activeTab === 'contributions' && (
                            <div className="space-y-4">
                                {contributions.length === 0 ? (
                                    <EmptyState icon={<FileText size={60} />} message="No pending contributions to review." />
                                ) : (
                                    contributions.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-[#121214] rounded-3xl border border-white/5 overflow-hidden hover:border-white/10 transition-all"
                                        >
                                            {/* Summary Row */}
                                            <div
                                                className="p-6 flex items-center gap-6 cursor-pointer"
                                                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                                            >
                                                <div className="w-14 h-14 bg-saffron/10 rounded-2xl flex-shrink-0 flex items-center justify-center">
                                                    <FileText className="text-saffron" size={24} />
                                                </div>
                                                <div className="flex-grow min-w-0">
                                                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                                                        <h3 className="font-bold text-white text-lg truncate">{item.title}</h3>
                                                        {getStatusBadge(item.status)}
                                                    </div>
                                                    <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                                        <span className="flex items-center gap-1"><User size={10} /> {item.profiles?.full_name || item.profiles?.username || 'Unknown'}</span>
                                                        <span className="flex items-center gap-1"><MapPin size={10} /> {item.state_id}</span>
                                                        <span className="flex items-center gap-1"><Tag size={10} /> {item.category}</span>
                                                        <span className="flex items-center gap-1"><Clock size={10} /> {new Date(item.created_at).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <ChevronDown size={20} className={`text-gray-500 transition-transform ${expandedId === item.id ? 'rotate-180' : ''}`} />
                                            </div>

                                            {/* Expanded Detail */}
                                            <AnimatePresence>
                                                {expandedId === item.id && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="border-t border-white/5 p-8 space-y-8">
                                                            {/* Full Content */}
                                                            <div className="space-y-4">
                                                                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 flex items-center gap-2">
                                                                    <Eye size={12} /> Full Contribution Content
                                                                </h4>
                                                                <div className="bg-white/[0.03] p-8 rounded-2xl border border-white/5">
                                                                    <p className="text-gray-300 leading-relaxed whitespace-pre-wrap text-sm">
                                                                        {item.content}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            {/* Metadata */}
                                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                                <MetaCard label="Contributor" value={item.profiles?.full_name || item.profiles?.username || 'Anonymous'} icon={<User size={14} />} />
                                                                <MetaCard label="State" value={item.state_id} icon={<MapPin size={14} />} />
                                                                <MetaCard label="Category" value={item.category} icon={<Tag size={14} />} />
                                                                <MetaCard label="Submitted" value={new Date(item.created_at).toLocaleString()} icon={<Clock size={14} />} />
                                                            </div>

                                                            {/* Admin Notes */}
                                                            {item.status === 'pending' && (
                                                                <div className="space-y-4">
                                                                    <h4 className="text-xs font-black uppercase tracking-widest text-gray-500">Admin Notes (optional)</h4>
                                                                    <textarea
                                                                        rows={2}
                                                                        placeholder="Add internal notes about this review..."
                                                                        className="w-full bg-white/[0.03] border border-white/10 text-white rounded-2xl p-4 text-sm outline-none focus:border-saffron/50 placeholder-gray-600 resize-none"
                                                                        value={adminNotes}
                                                                        onChange={e => setAdminNotes(e.target.value)}
                                                                    />
                                                                </div>
                                                            )}

                                                            {/* Action Buttons */}
                                                            {item.status === 'pending' && (
                                                                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                                                                    <button
                                                                        onClick={() => handleApproveContribution(item)}
                                                                        disabled={actionLoading === item.id}
                                                                        className="flex-1 flex items-center justify-center gap-3 py-4 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border border-emerald-500/20 disabled:opacity-50"
                                                                    >
                                                                        {actionLoading === item.id ? (
                                                                            <div className="animate-spin h-4 w-4 border-2 border-emerald-400 border-t-transparent rounded-full" />
                                                                        ) : (
                                                                            <><Check size={18} /> Approve & Publish</>
                                                                        )}
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleRejectContribution(item)}
                                                                        disabled={actionLoading === item.id}
                                                                        className="flex-1 flex items-center justify-center gap-3 py-4 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border border-red-500/20 disabled:opacity-50"
                                                                    >
                                                                        <X size={18} /> Reject
                                                                    </button>
                                                                    <div className="flex items-center gap-2 text-[10px] text-gray-600">
                                                                        <Mail size={12} />
                                                                        <span>User will be notified via email</span>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* Already reviewed */}
                                                            {item.status !== 'pending' && item.reviewed_at && (
                                                                <div className="flex items-center gap-3 text-xs text-gray-500 pt-4 border-t border-white/5">
                                                                    <ShieldCheck size={14} />
                                                                    Reviewed on {new Date(item.reviewed_at).toLocaleString()}
                                                                    {item.admin_notes && <span className="text-gray-600">• Note: {item.admin_notes}</span>}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        )}

                        {/* ────── HIDDEN GEMS TAB ────── */}
                        {activeTab === 'gems' && (
                            <div className="space-y-4">
                                {hiddenGems.length === 0 ? (
                                    <EmptyState icon={<Gem size={60} />} message="No pending hidden gem submissions." />
                                ) : (
                                    hiddenGems.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-[#121214] rounded-3xl border border-white/5 overflow-hidden p-6"
                                        >
                                            <div className="flex items-start gap-6">
                                                {item.image_url && (
                                                    <img
                                                        src={item.image_url}
                                                        alt={item.title}
                                                        className="w-32 h-24 rounded-2xl object-cover flex-shrink-0 border border-white/10"
                                                    />
                                                )}
                                                <div className="flex-grow space-y-3">
                                                    <h3 className="font-bold text-white text-lg">{item.title}</h3>
                                                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                                                    <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                                        <span className="flex items-center gap-1"><User size={10} /> {item.profiles?.full_name || 'Unknown'}</span>
                                                        <span className="flex items-center gap-1"><MapPin size={10} /> {item.state_id}</span>
                                                        <span className="flex items-center gap-1"><Clock size={10} /> {new Date(item.created_at).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 flex-shrink-0">
                                                    <button
                                                        onClick={() => handleApproveGem(item)}
                                                        disabled={actionLoading === item.id}
                                                        className="p-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-xl transition-all border border-emerald-500/20"
                                                        title="Approve"
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleRejectGem(item)}
                                                        disabled={actionLoading === item.id}
                                                        className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all border border-red-500/20"
                                                        title="Reject"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        )}
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
};

const MetaCard = ({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) => (
    <div className="bg-white/[0.03] p-4 rounded-2xl border border-white/5 space-y-2">
        <span className="text-[9px] font-black uppercase tracking-widest text-gray-500 flex items-center gap-1">{icon} {label}</span>
        <p className="text-white font-bold text-sm truncate">{value}</p>
    </div>
);

const EmptyState = ({ icon, message }: { icon: React.ReactNode; message: string }) => (
    <div className="bg-[#121214] p-32 rounded-[4rem] border-2 border-white/5 text-center flex flex-col items-center gap-8 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-saffron/20 to-transparent"></div>
        <motion.div 
            animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity }}
            className="text-gray-800 p-8 bg-white/5 rounded-[3rem] shadow-inner"
        >
            {icon}
        </motion.div>
        <div className="space-y-4 max-w-sm">
            <h3 className="text-3xl font-serif font-black text-gray-300">Sanctum is Clear</h3>
            <p className="text-gray-500 font-medium leading-relaxed">{message}</p>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 bg-saffron/5 border border-saffron/10 rounded-2xl text-saffron/40 text-[10px] font-black uppercase tracking-widest">
            <Sparkles size={14} />
            <span>Standing by for new submissions</span>
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-saffron/5 rounded-full blur-[60px] group-hover:bg-saffron/10 transition-all duration-1000"></div>
    </div>
);

export default AdminDashboard;
