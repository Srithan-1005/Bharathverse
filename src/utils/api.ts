import { supabase } from '../lib/supabase';
import type {
  Profile, Score, Contribution, HiddenGem, TravelPlan,
  QuizQuestion, HistoricalEra, HistoricalData, Mood, MoodRecommendation,
  CulturalSound, CulturalArchetype, CulturalDNAQuestion, Game, GameSession,
  Simulation, SimulationRun, Notification, State, District
} from '../types/database';

// ─── Legacy apiCall shim (kept for backward compatibility) ────────────────────
export const apiCall = async (endpoint: string, method = 'GET', body: any = null) => {
  try {
    if (endpoint === '/auth/login' && method === 'POST') {
      const { data, error } = await supabase.auth.signInWithPassword({ email: body.email, password: body.password });
      if (error) throw error;
      return { user: data.user, session: data.session };
    }
    if (endpoint === '/auth/register' && method === 'POST') {
      const { data, error } = await supabase.auth.signUp({
        email: body.email, password: body.password,
        options: { data: { full_name: body.name, username: body.username } }
      });
      if (error) throw error;
      return { user: data.user, session: data.session };
    }
    if (endpoint === '/quiz/score' && method === 'POST') {
      return db.saveActivityScore(body);
    }
    if (endpoint === '/contributions/submit' && method === 'POST') {
      return db.submitContribution(body);
    }
    throw new Error(`Endpoint ${endpoint} not implemented.`);
  } catch (err: any) {
    console.error('apiCall error:', err.message);
    throw err;
  }
};

// ═══════════════════════════════════════════════════════════════
//  db — user-facing helpers
// ═══════════════════════════════════════════════════════════════
export const db = {

  // ── Profiles ──────────────────────────────────────────────
  getProfile: async (userId: string): Promise<Profile> => {
    const { data, error } = await supabase
      .from('profiles').select('*').eq('id', userId).single();
    if (error) throw error;
    return data;
  },

  updateProfile: async (userId: string, updates: Partial<Profile>) => {
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId).select().single();
    if (error) throw error;
    return data;
  },

  // ── XP & Badges ───────────────────────────────────────────
  awardXP: async (userId: string, amount: number) => {
    const { data: profile, error: getError } = await supabase
      .from('profiles').select('xp_points, level').eq('id', userId).single();
    if (getError) throw getError;

    const newXP    = (profile.xp_points || 0) + amount;
    const newLevel = Math.floor(newXP / 1000) + 1;

    const { data, error } = await supabase
      .from('profiles')
      .update({ xp_points: newXP, level: newLevel, updated_at: new Date().toISOString() })
      .eq('id', userId).select().single();
    if (error) throw error;
    return data;
  },

  getBadges: async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles').select('badges').eq('id', userId).single();
    if (error) throw error;
    return data.badges || [];
  },

  addBadge: async (userId: string, badge: { id: string; name: string }) => {
    const { data: profile, error: getError } = await supabase
      .from('profiles').select('badges').eq('id', userId).single();
    if (getError) throw getError;

    const current = profile.badges || [];
    if (current.some((b: any) => b.id === badge.id)) return profile;

    const { data, error } = await supabase
      .from('profiles')
      .update({
        badges: [...current, { ...badge, earned_at: new Date().toISOString() }],
        updated_at: new Date().toISOString()
      })
      .eq('id', userId).select().single();
    if (error) throw error;
    return data;
  },

  // ── Cultural DNA ───────────────────────────────────────────
  saveCulturalDNA: async (userId: string, result: { archetype: string; scores: Record<string, number> }) => {
    const { data, error } = await supabase
      .from('profiles')
      .update({
        cultural_dna: { ...result, completed_at: new Date().toISOString() },
        updated_at: new Date().toISOString()
      })
      .eq('id', userId).select().single();
    if (error) throw error;
    return data;
  },

  getCulturalDNAQuestions: async (): Promise<CulturalDNAQuestion[]> => {
    const { data, error } = await supabase
      .from('cultural_dna_questions').select('*').order('sort_order');
    if (error) throw error;
    return data || [];
  },

  getCulturalArchetypes: async (): Promise<CulturalArchetype[]> => {
    const { data, error } = await supabase
      .from('cultural_archetypes').select('*');
    if (error) throw error;
    return data || [];
  },

  getArchetypeById: async (id: string): Promise<CulturalArchetype | null> => {
    const { data, error } = await supabase
      .from('cultural_archetypes').select('*').eq('id', id).single();
    if (error) return null;
    return data;
  },

  // ── States ─────────────────────────────────────────────────
  getAllStates: async (): Promise<State[]> => {
    const { data, error } = await supabase
      .from('states').select('*').order('name');
    if (error) throw error;
    return data || [];
  },

  getStateById: async (id: string): Promise<State | null> => {
    const { data, error } = await supabase
      .from('states').select('*').eq('id', id).single();
    if (error) return null;
    return data;
  },

  // ── Districts ──────────────────────────────────────────────
  getDistrictsByState: async (stateId: string): Promise<District[]> => {
    const { data, error } = await supabase
      .from('districts').select('*').eq('state_id', stateId).order('name');
    if (error) throw error;
    return data || [];
  },

  // ── Historical Eras ────────────────────────────────────────
  getHistoricalEras: async (): Promise<HistoricalEra[]> => {
    const { data, error } = await supabase
      .from('historical_eras').select('*').order('sort_order');
    if (error) throw error;
    return data || [];
  },

  // ── Historical Data ────────────────────────────────────────
  getHistoricalDataByState: async (stateId: string): Promise<HistoricalData[]> => {
    const { data, error } = await supabase
      .from('historical_data').select('*').eq('state_id', stateId)
      .order('created_at');
    if (error) throw error;
    return data || [];
  },

  // ── Quiz Questions ─────────────────────────────────────────
  getQuizQuestions: async (opts?: {
    category?: string;
    difficulty?: string;
    stateId?: string;
    limit?: number;
  }): Promise<QuizQuestion[]> => {
    let query = supabase.from('quiz_questions').select('*');
    if (opts?.category)   query = query.eq('category', opts.category);
    if (opts?.difficulty) query = query.eq('difficulty', opts.difficulty);
    if (opts?.stateId)    query = query.eq('state_id', opts.stateId);
    query = query.order('id');
    if (opts?.limit)      query = query.limit(opts.limit);
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // ── Moods ──────────────────────────────────────────────────
  getMoods: async (): Promise<Mood[]> => {
    const { data, error } = await supabase.from('moods').select('*');
    if (error) throw error;
    return data || [];
  },

  getMoodRecommendations: async (moodId: string): Promise<MoodRecommendation[]> => {
    const { data, error } = await supabase
      .from('mood_recommendations').select('*')
      .eq('mood_id', moodId).order('sort_order');
    if (error) throw error;
    return data || [];
  },

  savePreferredMoods: async (userId: string, moods: string[]) => {
    const { data, error } = await supabase
      .from('profiles')
      .update({ preferred_moods: moods, updated_at: new Date().toISOString() })
      .eq('id', userId).select().single();
    if (error) throw error;
    return data;
  },

  // ── Cultural Sounds ────────────────────────────────────────
  getCulturalSounds: async (stateId?: string): Promise<CulturalSound[]> => {
    let query = supabase.from('cultural_sounds').select('*');
    if (stateId) query = query.eq('state_id', stateId);
    query = query.order('created_at', { ascending: false });
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // ── Hidden Gems ────────────────────────────────────────────
  getHiddenGems: async (stateId?: string): Promise<HiddenGem[]> => {
    let query = supabase.from('hidden_gems').select('*').eq('status', 'approved');
    if (stateId) query = query.eq('state_id', stateId);
    query = query.order('created_at', { ascending: false });
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  submitHiddenGem: async (gemData: {
    title: string; description: string; stateId: string;
    locationType?: string; imageUrl?: string; lat?: number; lng?: number;
  }) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('hidden_gems')
      .insert([{
        user_id: user.id,
        title: gemData.title,
        description: gemData.description,
        state_id: gemData.stateId,
        location_type: gemData.locationType || null,
        image_url: gemData.imageUrl || null,
        lat: gemData.lat || null,
        lng: gemData.lng || null,
        status: 'pending'
      }])
      .select();
    if (error) throw error;
    return data;
  },

  // ── Travel Plans ───────────────────────────────────────────
  getTravelPlans: async (userId: string): Promise<TravelPlan[]> => {
    const { data, error } = await supabase
      .from('travel_plans').select('*').eq('user_id', userId)
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  getTravelPlanById: async (id: number): Promise<TravelPlan | null> => {
    const { data, error } = await supabase
      .from('travel_plans').select('*').eq('id', id).single();
    if (error) return null;
    return data;
  },

  createTravelPlan: async (plan: Omit<TravelPlan, 'id' | 'created_at' | 'updated_at'>) => {
    const { data, error } = await supabase
      .from('travel_plans').insert([plan]).select().single();
    if (error) throw error;
    return data;
  },

  updateTravelPlan: async (id: number, updates: Partial<TravelPlan>) => {
    const { data, error } = await supabase
      .from('travel_plans')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id).select().single();
    if (error) throw error;
    return data;
  },

  deleteTravelPlan: async (id: number) => {
    const { error } = await supabase.from('travel_plans').delete().eq('id', id);
    if (error) throw error;
    return true;
  },

  // ── Contributions ──────────────────────────────────────────
  submitContribution: async (body: {
    title: string; content: string; stateId: string;
    type: string; mediaUrls?: string[];
  }) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('contributions')
      .insert([{
        user_id: user.id,
        title: body.title,
        content: body.content,
        state_id: body.stateId,
        category: body.type,
        media_urls: body.mediaUrls || [],
        status: 'pending'
      }])
      .select();
    if (error) throw error;
    return { success: true, data };
  },

  getUserContributions: async (userId: string): Promise<Contribution[]> => {
    const { data, error } = await supabase
      .from('contributions').select('*').eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  getApprovedContributionsByState: async (stateId: string): Promise<Contribution[]> => {
    const { data, error } = await supabase
      .from('contributions').select('*')
      .eq('status', 'approved').ilike('state_id', stateId)
      .order('reviewed_at', { ascending: false });
    if (error) throw error;

    if (data && data.length > 0) {
      const userIds = [...new Set(data.filter(d => d.user_id).map(d => d.user_id))];
      if (userIds.length > 0) {
        const { data: profiles } = await supabase
          .from('profiles').select('id, full_name, username').in('id', userIds);
        if (profiles) {
          const map = Object.fromEntries(profiles.map(p => [p.id, p]));
          data.forEach(item => { if (item.user_id) item.profiles = map[item.user_id]; });
        }
      }
    }
    return data || [];
  },

  // ── Scores ─────────────────────────────────────────────────
  saveActivityScore: async (activityData: {
    score: number; total: number; type: string;
    level?: string; stateId?: string; metadata?: Record<string, unknown>;
  }): Promise<Score[]> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('scores')
      .insert([{
        user_id: user.id,
        score: activityData.score,
        total: activityData.total,
        activity_type: activityData.type,
        level: activityData.level || null,
        state_id: activityData.stateId || null,
        metadata: activityData.metadata || {}
      }])
      .select();
    if (error) throw error;
    return data || [];
  },

  getUserScores: async (userId: string): Promise<Score[]> => {
    const { data, error } = await supabase
      .from('scores').select('*').eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  getLeaderboard: async (activityType?: string, limitCount = 20) => {
    let query = supabase
      .from('scores')
      .select('user_id, score, total, activity_type, created_at')
      .order('score', { ascending: false })
      .limit(limitCount);
    if (activityType) query = query.eq('activity_type', activityType);
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // ── Games ──────────────────────────────────────────────────
  getGames: async (): Promise<Game[]> => {
    const { data, error } = await supabase
      .from('games').select('*').eq('is_active', true);
    if (error) throw error;
    return data || [];
  },

  saveGameSession: async (session: {
    gameId: string; score?: number; durationSeconds?: number; metadata?: Record<string, unknown>;
  }): Promise<GameSession> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('game_sessions')
      .insert([{
        user_id: user.id,
        game_id: session.gameId,
        score: session.score ?? null,
        duration_seconds: session.durationSeconds ?? null,
        metadata: session.metadata || {}
      }])
      .select().single();
    if (error) throw error;
    return data;
  },

  getUserGameSessions: async (userId: string): Promise<GameSession[]> => {
    const { data, error } = await supabase
      .from('game_sessions').select('*').eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  // ── Simulations ────────────────────────────────────────────
  getSimulations: async (): Promise<Simulation[]> => {
    const { data, error } = await supabase.from('simulations').select('*');
    if (error) throw error;
    return data || [];
  },

  saveSimulationRun: async (run: {
    simulationId: string; outcome?: Record<string, unknown>; score?: number;
  }): Promise<SimulationRun> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('simulation_runs')
      .insert([{
        user_id: user.id,
        simulation_id: run.simulationId,
        outcome: run.outcome || null,
        score: run.score ?? null
      }])
      .select().single();
    if (error) throw error;
    return data;
  },

  // ── Notifications ──────────────────────────────────────────
  getNotifications: async (userId: string): Promise<Notification[]> => {
    const { data, error } = await supabase
      .from('notifications').select('*').eq('user_id', userId)
      .order('created_at', { ascending: false }).limit(50);
    if (error) throw error;
    return data || [];
  },

  markNotificationRead: async (notifId: number) => {
    const { error } = await supabase
      .from('notifications').update({ is_read: true }).eq('id', notifId);
    if (error) throw error;
    return true;
  },

  markAllNotificationsRead: async (userId: string) => {
    const { error } = await supabase
      .from('notifications').update({ is_read: true })
      .eq('user_id', userId).eq('is_read', false);
    if (error) throw error;
    return true;
  },

  getUnreadCount: async (userId: string): Promise<number> => {
    const { count, error } = await supabase
      .from('notifications').select('*', { count: 'exact', head: true })
      .eq('user_id', userId).eq('is_read', false);
    if (error) return 0;
    return count || 0;
  }
};

// ═══════════════════════════════════════════════════════════════
//  admin — admin-only helpers
// ═══════════════════════════════════════════════════════════════
export const admin = {

  // ── Contributions ──────────────────────────────────────────
  getAllContributions: async (): Promise<Contribution[]> => {
    const { data, error } = await supabase
      .from('contributions').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return _joinProfiles(data || []);
  },

  getPendingContributions: async (): Promise<Contribution[]> => {
    const { data, error } = await supabase
      .from('contributions').select('*').eq('status', 'pending')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return _joinProfiles(data || []);
  },

  approveContribution: async (id: number, adminNotes?: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('contributions')
      .update({
        status: 'approved',
        admin_notes: adminNotes || null,
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', id).select('*').single();
    if (error) throw error;

    if (data?.user_id) {
      try {
        await db.awardXP(data.user_id, 300);
        await db.addBadge(data.user_id, { id: 'contributor', name: 'Scribe' });
        await _createNotification(data.user_id, 'contribution_approved', '✅ Contribution Approved!',
          `Your contribution "${data.title}" is now live on Bharat Verse.`);
      } catch (e) { console.warn('Post-approval actions failed (non-critical):', e); }
    }
    return data;
  },

  rejectContribution: async (id: number, adminNotes?: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('contributions')
      .update({
        status: 'rejected',
        admin_notes: adminNotes || null,
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', id).select('*').single();
    if (error) throw error;

    if (data?.user_id) {
      try {
        await _createNotification(data.user_id, 'contribution_rejected', '❌ Contribution Not Approved',
          `Your contribution "${data.title}" could not be approved. ${adminNotes || ''}`);
      } catch (e) { console.warn('Notification failed (non-critical):', e); }
    }
    return data;
  },

  // ── Hidden Gems ────────────────────────────────────────────
  getAllHiddenGems: async (): Promise<HiddenGem[]> => {
    const { data, error } = await supabase
      .from('hidden_gems').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return _joinProfiles(data || []);
  },

  getPendingHiddenGems: async (): Promise<HiddenGem[]> => {
    const { data, error } = await supabase
      .from('hidden_gems').select('*').eq('status', 'pending')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return _joinProfiles(data || []);
  },

  approveHiddenGem: async (id: number) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('hidden_gems')
      .update({ status: 'approved', reviewed_by: user.id, reviewed_at: new Date().toISOString() })
      .eq('id', id).select('*').single();
    if (error) throw error;

    if (data?.user_id) {
      try {
        await db.awardXP(data.user_id, 200);
        await _createNotification(data.user_id, 'gem_approved', '💎 Hidden Gem Approved!',
          `Your hidden gem "${data.title}" is now visible to all explorers!`);
      } catch (e) { console.warn('XP/Notification failed (non-critical):', e); }
    }
    return data;
  },

  rejectHiddenGem: async (id: number, adminNotes?: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('hidden_gems')
      .update({ status: 'rejected', admin_notes: adminNotes || null, reviewed_by: user.id, reviewed_at: new Date().toISOString() })
      .eq('id', id).select().single();
    if (error) throw error;
    return data;
  },

  // ── Notifications (admin broadcast) ───────────────────────
  sendNotification: async (userId: string, type: string, title: string, message?: string, metadata?: Record<string, unknown>) => {
    return _createNotification(userId, type, title, message, metadata);
  },

  // ── User management ────────────────────────────────────────
  getAllUsers: async (): Promise<Profile[]> => {
    const { data, error } = await supabase
      .from('profiles').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  setUserRole: async (userId: string, role: 'user' | 'admin') => {
    const { data, error } = await supabase
      .from('profiles').update({ role, updated_at: new Date().toISOString() })
      .eq('id', userId).select().single();
    if (error) throw error;
    return data;
  },

  getUserEmail: async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles').select('id, full_name, username, email').eq('id', userId).single();
    if (error) throw error;
    return data;
  },

  sendApprovalEmail: async (userEmail: string, userName: string, contributionTitle: string) => {
    const serviceId  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.warn('EmailJS not configured – skipping email notification');
      return;
    }
    try {
      await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId, template_id: templateId, user_id: publicKey,
          template_params: {
            to_email: userEmail, to_name: userName || 'Contributor',
            contribution_title: contributionTitle,
            message: `Your contribution "${contributionTitle}" has been approved and is now live on Bharat Verse! 🇮🇳`,
            site_name: 'Bharat Verse'
          }
        })
      });
    } catch (err) { console.error('Email send failed:', err); }
  }
};

// ═══════════════════════════════════════════════════════════════
//  Private helpers
// ═══════════════════════════════════════════════════════════════
async function _joinProfiles<T extends { user_id?: string | null; profiles?: any }>(items: T[]): Promise<T[]> {
  if (!items.length) return items;
  const userIds = [...new Set(items.filter(d => d.user_id).map(d => d.user_id as string))];
  if (!userIds.length) return items;

  const { data: profiles } = await supabase
    .from('profiles').select('id, full_name, username').in('id', userIds);

  if (profiles) {
    const map = Object.fromEntries(profiles.map(p => [p.id, p]));
    items.forEach(item => { if (item.user_id) item.profiles = map[item.user_id]; });
  }
  return items;
}

async function _createNotification(
  userId: string, type: string, title: string,
  message?: string, metadata?: Record<string, unknown>
) {
  const { error } = await supabase.from('notifications').insert([{
    user_id: userId, type, title,
    message: message || null,
    metadata: metadata || {}
  }]);
  if (error) console.warn('Notification insert failed:', error.message);
}
