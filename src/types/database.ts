// ============================================================
//  Bharat Verse — Database Types
//  Auto-matches supabase/schema.sql
// ============================================================

export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  bio: string | null;
  role: 'user' | 'admin';
  xp_points: number;
  level: number;
  badges: Badge[];
  cultural_dna: CulturalDNAResult | null;
  preferred_moods: string[];
  created_at: string;
  updated_at: string;
}

export interface Badge {
  id: string;
  name: string;
  earned_at: string;
}

export interface CulturalDNAResult {
  archetype: string;
  scores: Record<string, number>;
  completed_at: string;
}

// ── States ─────────────────────────────────────────────────
export interface State {
  id: string;
  name: string;
  region: string | null;
  capital: string | null;
  language: string[] | null;
  description: string | null;
  image_url: string | null;
  map_coords: { lat: number; lng: number; zoom?: number } | null;
  facts: string[];
  cuisine: string[];
  festivals: string[];
  created_at: string;
}

// ── Districts ───────────────────────────────────────────────
export interface District {
  id: number;
  state_id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  lat: number | null;
  lng: number | null;
  tags: string[];
  created_at: string;
}

// ── Historical Eras ─────────────────────────────────────────
export interface HistoricalEra {
  id: string;
  title: string;
  year_range: string;
  description: string;
  visual_url: string | null;
  stats: Record<string, string>;
  sort_order: number;
  created_at: string;
}

// ── Historical Data ─────────────────────────────────────────
export interface HistoricalData {
  id: number;
  state_id: string | null;
  era_id: string | null;
  period: string;
  title: string;
  description: string;
  image_url: string | null;
  created_at: string;
}

// ── Quiz ────────────────────────────────────────────────────
export interface QuizQuestion {
  id: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  state_id: string | null;
  question: string;
  options: string[];
  answer: string;
  explanation: string | null;
  image_url: string | null;
  created_at: string;
}

// ── Cultural DNA ────────────────────────────────────────────
export interface CulturalDNAQuestion {
  id: number;
  question: string;
  options: DNAOption[];
  sort_order: number;
  created_at: string;
}

export interface DNAOption {
  text: string;
  value: string;
  archetype_scores: Record<string, number>;
}

export interface CulturalArchetype {
  id: string;
  title: string;
  subtitle: string | null;
  description: string;
  image_url: string | null;
  color: string | null;
  traits: string[] | null;
  recommended_states: string[] | null;
  created_at: string;
}

// ── Moods ───────────────────────────────────────────────────
export interface Mood {
  id: string;
  title: string;
  icon_name: string | null;
  color: string | null;
  description: string | null;
  created_at: string;
}

export interface MoodRecommendation {
  id: number;
  mood_id: string;
  state_id: string;
  place_name: string;
  place_type: string;
  image_url: string | null;
  sort_order: number;
  created_at: string;
}

// ── Cultural Sounds ─────────────────────────────────────────
export interface CulturalSound {
  id: number;
  state_id: string;
  title: string;
  audio_url: string;
  category: string;
  description: string | null;
  duration_seconds: number | null;
  created_at: string;
}

// ── Hidden Gems ─────────────────────────────────────────────
export interface HiddenGem {
  id: number;
  user_id: string | null;
  state_id: string;
  title: string;
  description: string;
  location_type: string | null;
  image_url: string | null;
  lat: number | null;
  lng: number | null;
  status: 'pending' | 'approved' | 'rejected';
  admin_notes: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  // joined
  profiles?: Pick<Profile, 'id' | 'full_name' | 'username'>;
}

// ── Travel Plans ────────────────────────────────────────────
export interface TravelPlan {
  id: number;
  user_id: string;
  title: string;
  state_ids: string[];
  duration_days: number | null;
  budget_inr: number | null;
  budget_category: 'budget' | 'mid' | 'luxury' | null;
  plan_data: TravelPlanData;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface TravelPlanData {
  itinerary?: ItineraryDay[];
  places?: string[];
  guides?: TravelGuide[];
  costs?: TravelCost[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface TravelGuide {
  name: string;
  contact: string;
  speciality: string;
}

export interface TravelCost {
  category: string;
  amount: number;
  note?: string;
}

// ── Contributions ───────────────────────────────────────────
export interface Contribution {
  id: number;
  user_id: string;
  title: string;
  content: string;
  state_id: string | null;
  category: string;
  media_urls: string[];
  status: 'pending' | 'approved' | 'rejected';
  admin_notes: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  // joined
  profiles?: Pick<Profile, 'id' | 'full_name' | 'username'>;
}

// ── Scores ──────────────────────────────────────────────────
export interface Score {
  id: number;
  user_id: string;
  score: number;
  total: number;
  activity_type: 'quiz' | 'game' | 'expedition' | 'simulation';
  level: string | null;
  state_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

// ── Games ───────────────────────────────────────────────────
export interface Game {
  id: string;
  title: string;
  description: string | null;
  icon_name: string | null;
  xp_reward: number;
  difficulty: string;
  is_active: boolean;
  created_at: string;
}

export interface GameSession {
  id: number;
  user_id: string;
  game_id: string;
  score: number | null;
  duration_seconds: number | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

// ── Simulations ─────────────────────────────────────────────
export interface Simulation {
  id: string;
  title: string;
  description: string | null;
  era_id: string | null;
  config: Record<string, unknown>;
  created_at: string;
}

export interface SimulationRun {
  id: number;
  user_id: string;
  simulation_id: string;
  outcome: Record<string, unknown> | null;
  score: number | null;
  created_at: string;
}

// ── Notifications ───────────────────────────────────────────
export interface Notification {
  id: number;
  user_id: string;
  type: string;
  title: string;
  message: string | null;
  is_read: boolean;
  metadata: Record<string, unknown>;
  created_at: string;
}
