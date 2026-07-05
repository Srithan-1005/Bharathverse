import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';
import { statesData } from '../data/statesData';
import { ArrowRight, ChevronRight } from 'lucide-react';

// ─── Category config ──────────────────────────────────────────────────────────
const categoryMeta: Record<string, {
  title: string;
  tagline: string;
  heroImage: string;
  accentColor: string;
  sections: {
    id: string;
    title: string;
    bannerImage: string;
    bannerTitle: string;
    topics: { id: string; label: string; icon: string; emoji: string }[];
  }[];
  didYouKnow: { title: string; text: string; image: string }[];
}> = {
  culture: {
    title: 'Culture & Traditions',
    tagline: 'Discover · Learn · Immerse · Connect',
    heroImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80',
    accentColor: '#7B1537',
    sections: [
      {
        id: 'cultural-expressions',
        title: 'Cultural Expressions',
        bannerImage: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Cultural Expressions',
        topics: [
          { id: 'classical-dances', label: 'Classical Dances of India', icon: '💃', emoji: '🎭' },
          { id: 'festivals', label: 'Festivals of India', icon: '🎆', emoji: '🪔' },
          { id: 'food-culture', label: 'Food and Culture', icon: '🍛', emoji: '🥘' },
          { id: 'musical-instruments', label: 'Musical Instruments', icon: '🎵', emoji: '🎶' },
          { id: 'textiles-fabrics', label: 'Textiles and Fabrics', icon: '🧵', emoji: '🪡' },
          { id: 'timeless-trends', label: 'Timeless Trends', icon: '✨', emoji: '💫' },
        ],
      },
      {
        id: 'legends-legacies',
        title: 'Legends & Legacies',
        bannerImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Legends & Legacies',
        topics: [
          { id: 'folktales', label: 'Folktales of India', icon: '📖', emoji: '📚' },
          { id: 'healing-ages', label: 'Healing Through the Ages', icon: '🌿', emoji: '🪴' },
          { id: 'iconic-battles', label: 'Iconic Battles of India', icon: '⚔️', emoji: '🛡️' },
          { id: 'jewellery-nizams', label: 'Jewellery of the Nizams', icon: '💍', emoji: '👑' },
          { id: 'legendary-figures', label: 'Legendary Figures', icon: '🦁', emoji: '🌟' },
        ],
      },
      {
        id: 'performing-arts',
        title: 'Performing Arts',
        bannerImage: 'https://images.unsplash.com/photo-1582560475093-ba66accbc424?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Performing Arts',
        topics: [
          { id: 'theatre-drama', label: 'Theatre & Drama', icon: '🎭', emoji: '🎪' },
          { id: 'folk-music', label: 'Folk Music', icon: '🎵', emoji: '🎸' },
          { id: 'martial-arts', label: 'Martial Arts', icon: '🥋', emoji: '⚡' },
          { id: 'puppetry', label: 'Puppetry', icon: '🎪', emoji: '🪆' },
          { id: 'street-arts', label: 'Street Arts', icon: '🎨', emoji: '🖌️' },
        ],
      },
      {
        id: 'living-traditions',
        title: 'Living Traditions',
        bannerImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Living Traditions',
        topics: [
          { id: 'handicrafts', label: 'Handicrafts', icon: '🏺', emoji: '🎋' },
          { id: 'tribal-heritage', label: 'Tribal Heritage', icon: '🌿', emoji: '🌾' },
          { id: 'oral-traditions', label: 'Oral Traditions', icon: '🎤', emoji: '📣' },
          { id: 'sacred-rituals', label: 'Sacred Rituals', icon: '🕯️', emoji: '🪔' },
          { id: 'yoga-wellness', label: 'Yoga & Wellness', icon: '🧘', emoji: '☮️' },
        ],
      },
    ],
    didYouKnow: [
      {
        title: 'Kalaripayattu — The Mother of Martial Arts',
        text: 'Developed in Kerala over 3,000 years ago, Kalaripayattu is considered the world\'s oldest martial art. It blends combat, acrobatics, healing, and spirituality. Bruce Lee studied it, and it is believed to have influenced kung fu and karate through Buddhist monks who carried it along the Silk Route.',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      },
      {
        title: 'The Silk Route & Indian Textiles',
        text: 'India was the world\'s largest textile producer for most of recorded history. Its Dhaka Muslin was so fine it was called "woven air" — a single saree weighed less than 10 grams. The British Parliament banned its import to protect British mills, contributing to the decline of this millenia-old tradition.',
        image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },

  tourism: {
    title: 'Tourism & Travel',
    tagline: 'Explore · Experience · Discover · Journey',
    heroImage: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=1600&q=80',
    accentColor: '#1B4332',
    sections: [
      {
        id: 'heritage-sites',
        title: 'Heritage Sites',
        bannerImage: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'UNESCO World Heritage',
        topics: [
          { id: 'forts-palaces', label: 'Forts & Palaces', icon: '🏰', emoji: '🏯' },
          { id: 'ancient-temples', label: 'Ancient Temples', icon: '🛕', emoji: '⛩️' },
          { id: 'step-wells', label: 'Step Wells', icon: '🌊', emoji: '💧' },
          { id: 'cave-complexes', label: 'Cave Complexes', icon: '🗿', emoji: '🏔️' },
          { id: 'walled-cities', label: 'Walled Cities', icon: '🏙️', emoji: '🌆' },
        ],
      },
      {
        id: 'natural-wonders',
        title: 'Natural Wonders',
        bannerImage: 'https://images.unsplash.com/photo-1567306226408-4e4e5f1b8c22?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Natural Wonders of India',
        topics: [
          { id: 'himalayan-peaks', label: 'Himalayan Peaks', icon: '🏔️', emoji: '⛰️' },
          { id: 'backwaters', label: 'Backwaters', icon: '🛶', emoji: '🌊' },
          { id: 'desert-landscapes', label: 'Desert Landscapes', icon: '🏜️', emoji: '☀️' },
          { id: 'tiger-reserves', label: 'Tiger Reserves', icon: '🐯', emoji: '🌿' },
          { id: 'coastal-beaches', label: 'Coastal Beaches', icon: '🏖️', emoji: '🌴' },
          { id: 'tea-gardens', label: 'Tea Gardens', icon: '🍵', emoji: '🌱' },
        ],
      },
    ],
    didYouKnow: [
      {
        title: 'India Has 42 UNESCO World Heritage Sites',
        text: 'India ranks 6th in the world for the number of UNESCO World Heritage Sites, with 42 inscribed locations spanning ancient civilisations, natural landscapes, and living cultural traditions from the Himalayas to the ocean.',
        image: 'https://images.unsplash.com/photo-1585123334904-845d60e97b29?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },

  food: {
    title: 'Food & Cuisine',
    tagline: 'Savour · Explore · Taste · Experience',
    heroImage: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=80',
    accentColor: '#92400E',
    sections: [
      {
        id: 'regional-cuisines',
        title: 'Regional Cuisines',
        bannerImage: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Regional Cuisines of India',
        topics: [
          { id: 'north-indian', label: 'North Indian Cuisine', icon: '🍛', emoji: '🫙' },
          { id: 'south-indian', label: 'South Indian Cuisine', icon: '🥘', emoji: '🌶️' },
          { id: 'coastal-seafood', label: 'Coastal Seafood', icon: '🐟', emoji: '🦐' },
          { id: 'street-food', label: 'Street Food Culture', icon: '🌮', emoji: '🌯' },
          { id: 'royal-recipes', label: 'Royal Recipes', icon: '👑', emoji: '🍽️' },
          { id: 'tribal-cuisine', label: 'Tribal Cuisine', icon: '🌿', emoji: '🥗' },
        ],
      },
      {
        id: 'sweets-desserts',
        title: 'Sweets & Desserts',
        bannerImage: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'The Sweet Heritage of India',
        topics: [
          { id: 'festival-sweets', label: 'Festival Sweets', icon: '🍬', emoji: '🎉' },
          { id: 'mithai-traditions', label: 'Mithai Traditions', icon: '🍫', emoji: '🍭' },
          { id: 'halwa-kheer', label: 'Halwa & Kheer', icon: '🥣', emoji: '🍮' },
          { id: 'payasam-varieties', label: 'Payasam Varieties', icon: '🥛', emoji: '🌺' },
          { id: 'ladoo-barfi', label: 'Ladoo & Barfi', icon: '🧁', emoji: '✨' },
        ],
      },
    ],
    didYouKnow: [
      {
        title: 'India Has Over 35 GI-Tagged Foods',
        text: 'India\'s Geographical Indication (GI) tag protects over 35 food items whose unique qualities are tied to their region of origin — from Darjeeling tea and Alphonso mangoes to Mathania chillies and Bikaneri bhujia.',
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },

  history: {
    title: 'History & Heritage',
    tagline: 'Discover · Honour · Remember · Learn',
    heroImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80',
    accentColor: '#312E81',
    sections: [
      {
        id: 'ancient-india',
        title: 'Ancient India',
        bannerImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Ancient India',
        topics: [
          { id: 'indus-valley', label: 'Indus Valley Civilisation', icon: '🏛️', emoji: '🗺️' },
          { id: 'vedic-age', label: 'Vedic Age', icon: '📜', emoji: '🌟' },
          { id: 'maurya-empire', label: 'Maurya Empire', icon: '🦁', emoji: '⚡' },
          { id: 'gupta-golden-age', label: 'Gupta Golden Age', icon: '✨', emoji: '📚' },
          { id: 'south-india-kingdoms', label: 'South India Kingdoms', icon: '🛕', emoji: '🌊' },
        ],
      },
      {
        id: 'medieval-india',
        title: 'Medieval India',
        bannerImage: 'https://images.unsplash.com/photo-1585123334904-845d60e97b29?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Medieval India',
        topics: [
          { id: 'delhi-sultanate', label: 'Delhi Sultanate', icon: '🏰', emoji: '⚔️' },
          { id: 'mughal-empire', label: 'Mughal Empire', icon: '🕌', emoji: '💎' },
          { id: 'rajput-kingdoms', label: 'Rajput Kingdoms', icon: '🏯', emoji: '🛡️' },
          { id: 'vijayanagara-empire', label: 'Vijayanagara Empire', icon: '🌺', emoji: '🏛️' },
          { id: 'maratha-empire', label: 'Maratha Empire', icon: '🦅', emoji: '💫' },
        ],
      },
      {
        id: 'freedom-movement',
        title: 'Footprints of Freedom',
        bannerImage: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=1600&q=80',
        bannerTitle: 'Footprints of Freedom',
        topics: [
          { id: 'freedom-fighters', label: 'Freedom Fighters', icon: '🕊️', emoji: '🌟' },
          { id: '1857-revolt', label: '1857 Revolt', icon: '⚔️', emoji: '🔥' },
          { id: 'gandhi-satyagraha', label: 'Gandhi & Satyagraha', icon: '✌️', emoji: '🌿' },
          { id: 'subhas-chandra-bose', label: 'Subhas Chandra Bose', icon: '🦁', emoji: '💪' },
          { id: 'independence-1947', label: 'Independence 1947', icon: '🇮🇳', emoji: '🎉' },
        ],
      },
    ],
    didYouKnow: [
      {
        title: 'India Was the World\'s Largest Economy for 1700 Years',
        text: 'From 1 CE to 1700 CE, India consistently held the largest share of world GDP — peaking at 35% around 1700. The Mughal Empire alone had a GDP larger than all of Europe combined at its zenith in the 17th century.',
        image: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
};

// ─── Component ────────────────────────────────────────────────────────────────
const CategoryExplore = () => {
  const { categoryId = 'culture' } = useParams<{ categoryId: string }>();
  const meta = categoryMeta[categoryId] || categoryMeta.culture;

  useEffect(() => { window.scrollTo(0, 0); }, [categoryId]);

  // States filtered for this category
  const filteredStates = Object.values(statesData).filter(state =>
    (state as any).sections?.some((s: any) => s.id === categoryId)
  ).map(state => ({
    ...state,
    targetSection: (state as any).sections?.find((s: any) => s.id === categoryId)
  }));

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: 'Georgia, serif', background: '#F5F0EB' }}>
      <Navbar />

      {/* ── HERO BANNER ──────────────────────────────────────────────────────── */}
      <header className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={meta.heroImage} alt={meta.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#7B1537]/80 via-[#7B1537]/60 to-[#7B1537]/80" />
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          {/* Decorative mandala icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-6xl mb-6"
          >
            🪷
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFC107] text-xs font-bold uppercase tracking-[0.4em] mb-4"
          >
            {meta.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
            style={{ textShadow: '2px 4px 12px rgba(0,0,0,0.4)' }}
          >
            {meta.title}
          </motion.h1>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-white/70 text-sm">
            <Link to="/" className="hover:text-[#FFC107] transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-[#FFC107]">{meta.title}</span>
          </div>
        </div>
      </header>

      <main>
        {/* ── CATEGORY SECTIONS (Indian Culture Pattern) ───────────────────── */}
        {meta.sections.map((section) => (
          <div key={section.id}>
            {/* Section Banner — full-width photo with centered title */}
            <div
              className="relative w-full h-36 flex items-center justify-center overflow-hidden"
              style={{ backgroundImage: `url(${section.bannerImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="absolute inset-0 bg-[#7B1537]/70" />
              <h2 className="relative z-10 text-2xl md:text-4xl font-bold text-white tracking-wide text-center drop-shadow-lg">
                {section.bannerTitle}
              </h2>
            </div>

            {/* Topic Cards — maroon rounded squares with white emoji icons */}
            <div
              className="py-10 px-4"
              style={{
                background: '#F0EBE3',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c4a882' fill-opacity='0.15'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v2c9.941 0 18 8.059 18 18h2zm0 0c0 11.046 8.954 20 20 20v-2c-9.941 0-18-8.059-18-18h-2z'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            >
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-wrap justify-center gap-5">
                  {section.topics.map((topic, ti) => (
                    <Link
                      key={topic.id}
                      to={`/explore/${categoryId}/topic/${topic.id}`}
                      className="group flex flex-col items-center gap-3 cursor-pointer"
                      style={{ width: '160px' }}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: ti * 0.07 }}
                        className="w-28 h-28 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl relative overflow-hidden"
                        style={{
                          background: 'linear-gradient(135deg, #7B1537 0%, #9B1D42 100%)',
                          border: '2px solid rgba(255,193,7,0.3)',
                          boxShadow: '0 4px 20px rgba(123,21,55,0.3)',
                        }}
                      >
                        {/* Gold border glow on hover */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                          style={{ border: '2px solid #FFC107', boxShadow: '0 0 15px rgba(255,193,7,0.4)' }} />
                        <span className="text-4xl relative z-10" role="img">{topic.icon}</span>
                      </motion.div>
                      <p className="text-center text-xs font-bold leading-tight text-[#3D1418] group-hover:text-[#7B1537] transition-colors">
                        {topic.label}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* ── DID YOU KNOW ─────────────────────────────────────────────────── */}
        {meta.didYouKnow.length > 0 && (
          <div className="bg-white py-0">
            <div
              className="px-6 py-4"
              style={{ background: '#F0EBE3', backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c4a882' fill-opacity='0.15'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v2c9.941 0 18 8.059 18 18h2zm0 0c0 11.046 8.954 20 20 20v-2c-9.941 0-18-8.059-18-18h-2z'/%3E%3C/g%3E%3C/svg%3E")` }}
            >
              <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-[#3D1418] mb-8" style={{ fontFamily: 'Georgia, serif' }}>
                  Did You Know ?
                </h2>
                <div className="space-y-8">
                  {meta.didYouKnow.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="flex flex-col md:flex-row overflow-hidden rounded-2xl shadow-lg border border-[#E8D5C0]"
                    >
                      <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="md:w-3/5 p-8 md:p-12 bg-white flex flex-col justify-center">
                        <h3 className="text-2xl font-bold text-[#7B1537] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                          {item.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-base">
                          {item.text}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── STATE-BY-STATE EXPLORATION ───────────────────────────────────── */}
        {filteredStates.length > 0 && (
          <>
            {/* Banner */}
            <div
              className="relative w-full h-36 flex items-center justify-center overflow-hidden"
              style={{
                backgroundImage: `url(https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80)`,
                backgroundSize: 'cover', backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-[#7B1537]/75" />
              <h2 className="relative z-10 text-2xl md:text-4xl font-bold text-white tracking-wide text-center">
                Explore by State
              </h2>
            </div>

            <div
              className="py-12 px-6"
              style={{
                background: '#F0EBE3',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c4a882' fill-opacity='0.15'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v2c9.941 0 18 8.059 18 18h2zm0 0c0 11.046 8.954 20 20 20v-2c-9.941 0-18-8.059-18-18h-2z'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            >
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filteredStates.slice(0, 8).map((state, index) => (
                    <motion.div
                      key={(state as any).id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-[#E8D5C0] flex flex-col md:flex-row"
                    >
                      <div className="md:w-5/12 h-56 md:h-auto relative overflow-hidden shrink-0">
                        <img
                          src={(state as any).targetSection?.image || (state as any).heroImage}
                          alt={(state as any).name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#7B1537]/70 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white text-xl font-bold drop-shadow-lg">
                          {(state as any).name}
                        </div>
                      </div>

                      <div className="p-6 md:w-7/12 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-[#7B1537] mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                            {(state as any).targetSection?.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                            {(state as any).targetSection?.content?.substring(0, 160)}...
                          </p>
                        </div>

                        <Link
                          to={`/state/${(state as any).id}/${categoryId}`}
                          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white px-5 py-2.5 rounded-full self-start transition-all hover:gap-3 hover:shadow-lg"
                          style={{ background: 'linear-gradient(135deg, #7B1537 0%, #9B1D42 100%)' }}
                        >
                          Explore Full Story <ArrowRight size={16} />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── BOTTOM CTA ───────────────────────────────────────────────────── */}
        <div
          className="py-20 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #7B1537 0%, #4A0D22 100%)' }}
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
            <span className="text-[300px]">🪷</span>
          </div>
          <div className="relative z-10 max-w-3xl mx-auto px-6 space-y-6">
            <p className="text-[#FFC107] text-xs font-bold uppercase tracking-[0.4em]">Bharat Verse Portal</p>
            <h2 className="text-4xl md:text-6xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
              Discover the Soul of India
            </h2>
            <p className="text-lg text-white/70 italic leading-relaxed">
              "India is not a country. It is a civilisation — one that has been continuously refining itself for 5,000 years."
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                to="/map"
                className="px-10 py-4 font-bold text-sm uppercase tracking-widest rounded-full transition-all hover:scale-105 hover:shadow-xl"
                style={{ background: '#FFC107', color: '#3D1418' }}
              >
                Explore India Map
              </Link>
              <Link
                to="/quiz"
                className="px-10 py-4 font-bold text-sm uppercase tracking-widest rounded-full border-2 border-white/40 text-white hover:bg-white hover:text-[#7B1537] transition-all"
              >
                Take the Quiz
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryExplore;
