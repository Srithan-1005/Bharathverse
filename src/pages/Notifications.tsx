import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { 
  Bell, CheckCircle2, XCircle, Trophy, 
  ChevronRight, Clock, Info, 
  ArrowLeft, BellOff
} from 'lucide-react';
import { db } from '../utils/api';
import { supabase } from '../lib/supabase';
import type { Notification } from '../types/database';

const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/login');
        return;
      }
      setUserId(session.user.id);
      loadNotifications(session.user.id);
    };

    checkAuth();
  }, [navigate]);

  const loadNotifications = async (uid: string) => {
    setLoading(true);
    try {
      const data = await db.getNotifications(uid);
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      await db.markNotificationRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (err) {
      console.error('Failed to mark read:', err);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (!userId) return;
    try {
      await db.markAllNotificationsRead(userId);
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    } catch (err) {
      console.error('Failed to mark all read:', err);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'contribution_approved':
      case 'gem_approved':
        return <CheckCircle2 className="text-emerald-500" size={20} />;
      case 'contribution_rejected':
      case 'gem_rejected':
        return <XCircle className="text-red-500" size={20} />;
      case 'achievement':
        return <Trophy className="text-saffron" size={20} />;
      default:
        return <Info className="text-blue-500" size={20} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]" style={{ fontFamily: 'Georgia, serif' }}>
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-6 py-16 w-full">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-stone-200 pb-8">
            <div className="space-y-4">
               <div className="flex items-center gap-3 text-[#7B1537] mb-2">
                  <Bell className="fill-current opacity-20" size={32} />
                  <span className="text-xs font-black uppercase tracking-[0.4em]">Personal Alerts</span>
               </div>
               <h1 className="text-4xl md:text-5xl font-bold text-[#3D1418]">Notifications Hub</h1>
               <p className="text-stone-500 text-lg italic">Tracking your impact on Bharat Verse.</p>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={handleMarkAllAsRead}
                className="px-6 py-2.5 bg-stone-100 hover:bg-stone-200 text-[#3D1418] rounded-full text-xs font-black uppercase tracking-widest transition-all border border-stone-200"
              >
                Mark All as Read
              </button>
            </div>
        </div>

        {/* Notifications List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-[#7B1537]/20 border-t-[#7B1537] rounded-full animate-spin" />
            <p className="text-stone-400 font-bold italic">Gathering your updates...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="bg-white rounded-[3rem] p-20 text-center border border-dashed border-stone-200 flex flex-col items-center gap-6 shadow-sm">
            <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center text-stone-300">
               <BellOff size={48} />
            </div>
            <div className="space-y-2">
               <h3 className="text-2xl font-bold text-[#3D1418]">No new alerts for now</h3>
               <p className="text-stone-400 max-w-sm mx-auto">Explore the map, contribute cultural facts, or take a quiz to see updates here.</p>
            </div>
            <Link to="/" className="px-10 py-3 bg-[#7B1537] text-white rounded-full text-xs font-black uppercase tracking-widest shadow-lg hover:shadow-xl transition-all">
               Deep Explore
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {notifications.map((notif) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={`relative group bg-white rounded-3xl p-6 border-2 transition-all hover:shadow-xl ${
                    notif.is_read ? 'border-stone-100 opacity-70' : 'border-[#7B1537]/10 shadow-md ring-1 ring-[#7B1537]/5'
                  }`}
                >
                  <div className="flex gap-6 items-start">
                    {/* Icon Container */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 ${
                      notif.is_read ? 'bg-stone-50' : 'bg-[#7B1537]/5'
                    }`}>
                      {getIcon(notif.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-grow space-y-2">
                      <div className="flex items-center justify-between">
                         <h4 className={`font-bold text-xl ${notif.is_read ? 'text-stone-700' : 'text-[#3D1418]'}`}>
                            {notif.title}
                         </h4>
                         {!notif.is_read && (
                           <span className="w-3 h-3 bg-[#7B1537] rounded-full animate-pulse shadow-[0_0_10px_#7B1537]" />
                         )}
                      </div>
                      <p className="text-stone-600 leading-relaxed">
                        {notif.message}
                      </p>
                      <div className="flex items-center gap-4 pt-2">
                         <div className="flex items-center gap-1.5 text-[10px] font-black text-stone-400 uppercase tracking-widest">
                            <Clock size={12} />
                            {new Date(notif.created_at).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                         </div>
                         <div className="h-4 w-px bg-stone-200" />
                         <span className="text-[10px] font-black text-[#7B1537] uppercase tracking-widest">
                            {notif.type.replace(/_/g, ' ')}
                         </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 shrink-0">
                      {!notif.is_read && (
                        <button 
                          onClick={() => handleMarkAsRead(notif.id)}
                          className="p-3 bg-stone-50 hover:bg-[#7B1537] hover:text-white text-stone-400 rounded-full transition-all shadow-sm"
                          title="Mark as Read"
                        >
                          <ChevronRight size={20} />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
           <Link to="/profile" className="flex items-center gap-2 group text-[#7B1537] font-bold">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to My Profile
           </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Notifications;
