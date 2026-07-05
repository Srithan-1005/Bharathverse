import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { 
  ChevronRight, ArrowLeft, MapPin, 
  Sparkles, BookOpen, Share2, Play 
} from 'lucide-react';

// ─── Topic Detail Data ────────────────────────────────────────────────────────
interface SubItem {
  id: string;
  name: string;
  image: string;
  description: string;
  location?: string;
  tags?: string[];
}

interface TopicData {
  id: string;
  title: string;
  description: string;
  heroImage: string;
  aboutText: string;
  itemsIntro: string;
  items: SubItem[];
  subThemes: {
    title: string;
    description: string;
    image: string;
  }[];
  didYouKnow: string[];
}

const topicContent: Record<string, TopicData> = {
  'classical-dances': {
    id: 'classical-dances',
    title: 'Classical Dances of India',
    description: 'A divine symphony of expression, rhythm, and storytelling that has evolved over thousands of years.',
    heroImage: 'https://images.unsplash.com/photo-1582560475093-ba66accbc424?auto=format&fit=crop&w=1600&q=80',
    aboutText: 'The classical dance forms of India are deeply rooted in the Natya Shastra, the ancient Sanskrit text on performing arts. Each dance form represents a unique regional culture, storytelling tradition, and spiritual philosophy, blending intricate footwork with expressive hand gestures (mudras) and facial expressions (abhinaya).',
    itemsIntro: 'Explore the major classical dance traditions recognized by the Sangeet Natak Akademi.',
    items: [
      {
        id: 'bharatanatyam',
        name: 'Bharatanatyam',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80',
        description: 'Originating from the temples of Tamil Nadu, it is known for its fixed upper torso, bent legs, and spectacular footwork.',
        location: 'Tamil Nadu',
        tags: ['Oldest', 'Spiritual', 'Solo']
      },
      {
        id: 'kathakali',
        name: 'Kathakali',
        image: 'https://images.unsplash.com/photo-1582560475093-ba66accbc424?auto=format&fit=crop&w=800&q=80',
        description: 'A "story play" genre of art that is distinguished by the elaborately colorful make-up, costumes and face masks.',
        location: 'Kerala',
        tags: ['Drama', 'Vibrant', 'Epic']
      },
      {
        id: 'kathak',
        name: 'Kathak',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
        description: 'Tracing its origins to the nomadic bards of ancient northern India, known as Kathakars or storytellers.',
        location: 'Uttar Pradesh',
        tags: ['Storytelling', 'Rhythmic', 'Graceful']
      },
      {
        id: 'odissi',
        name: 'Odissi',
        image: 'https://images.unsplash.com/photo-1590733401083-ef99564f33fd?auto=format&fit=crop&w=800&q=80',
        description: 'A major ancient classical dance that originated in the Hindu temples of Odisha.',
        location: 'Odisha',
        tags: ['Fluid', 'Temple Art', 'Sculptural']
      }
    ],
    subThemes: [
      {
        title: 'The Art of Mudras',
        description: 'Understanding the 28 root hand gestures and their thousands of combinations used to narrate complex epics.',
        image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Vastra & Shringar',
        description: 'The significance of silk costumes, temple jewellery, and the meticulous process of ritualistic makeup.',
        image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80'
      }
    ],
    didYouKnow: [
      'The Natya Shastra, often called the "Fifth Veda", is the foundation of all Indian classical dances.',
      'Kathakali makeup can take up to 4-5 hours for a single performance.',
      'Sonal Mansingh was the first Indian woman dancer to be awarded the Padma Vibhushan.'
    ]
  },
  'festivals': {
    id: 'festivals',
    title: 'Festivals of India',
    description: 'A vibrant kaleidoscope of colors, rituals, and communities celebrating the spirit of togetherness.',
    heroImage: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1600&q=80',
    aboutText: 'Indian festivals are as diverse as its people. They mark everything from harvest and seasonal changes to legendary victories of good over evil. These celebrations are more than just events; they are threads that weave the social and spiritual fabric of the nation.',
    itemsIntro: 'Experience the most significant celebrations that define the Indian calendar.',
    items: [
      {
        id: 'diwali',
        name: 'Diwali',
        image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=80',
        description: 'The Festival of Lights, celebrating the victory of light over darkness and knowledge over ignorance.',
        location: 'Pan-India',
        tags: ['Lights', 'Prosperity', 'Global']
      },
      {
        id: 'holi',
        name: 'Holi',
        image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=800&q=80',
        description: 'The Festival of Colors, welcoming spring and celebrating love and the triumph of good.',
        location: 'Pan-India',
        tags: ['Colors', 'Spring', 'Joy']
      }
    ],
    subThemes: [
      {
        title: 'The Harvest Spirit',
        description: 'Exploring Pongal, Onam, and Baisakhi - when India thanks nature for its bounty.',
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80'
      }
    ],
    didYouKnow: [
      'The Kumbh Mela is so large that the gathering is visible from space.',
      'Diwali is an official holiday in over 10 countries outside India.'
    ]
  },
  'tourism': {
    id: 'tourism',
    title: 'Tourism & Expedition',
    description: 'From the snow-capped Himalayas to the tropical backwaters, discover India like never before.',
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=80',
    aboutText: 'Tourism in India is a journey through time, spirituality, and breathtaking nature. Whether you are seeking the adrenaline of the mountains, the peace of a desert sunset, or the ancient whispers of temple ruins, the Indian subcontinent offers a myriad of experiences that stay with you forever.',
    itemsIntro: 'Select your next destination from our curated expeditions.',
    items: [
      {
        id: 'raj-deserts',
        name: 'The Golden Deserts',
        image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=800&q=80',
        description: 'Explore the sand dunes of Jaisalmer and the majestic forts of Rajasthan.',
        location: 'Rajasthan',
        tags: ['Heritage', 'Desert', 'Royal']
      },
      {
        id: 'ker-waters',
        name: 'The Emerald Backwaters',
        image: 'https://images.unsplash.com/photo-1593179241557-bce1eb92e47e?auto=format&fit=crop&w=800&q=80',
        description: 'A serene journey through the palm-fringed canals and lagoons of Alleppey.',
        location: 'Kerala',
        tags: ['Nature', 'Peaceful', 'Backwaters']
      },
      {
        id: 'himalayan-peaks',
        name: 'Himalayan Highs',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
        description: 'Breathtaking vistas and spiritual retreats in the lap of the highest mountains.',
        location: 'Leh-Ladakh',
        tags: ['Adventure', 'Peaks', 'High Altitude']
      }
    ],
    subThemes: [
      {
        title: 'Spiritual Circuits',
        description: 'Tracing the path of Enlightenment through Varanasi, Bodh Gaya, and Rishikesh.',
        image: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Wildlife Safaris',
        description: 'Into the wild: Spotting tigers in Ranthambore and elephants in Periyar.',
        image: 'https://images.unsplash.com/photo-1508197149814-0cc02e8b7f74?auto=format&fit=crop&w=800&q=80'
      }
    ],
    didYouKnow: [
      'India has 42 UNESCO World Heritage Sites, ranging from ancient caves to modern architectural marvels.',
      'The Palace on Wheels is consistently ranked among the top ten luxury trains in the world.',
      'Mawsynram in Meghalaya is the wettest place on Earth, receiving over 11,800mm of rain annually.'
    ]
  }
};

const TopicDetail = () => {
  const { categoryId = 'culture', topicId = '' } = useParams<{ categoryId: string, topicId: string }>();
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  
  const data = topicContent[topicId] || {
    id: topicId,
    title: topicId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    description: `Exploring the rich legacy and future of ${topicId.replace(/-/g, ' ')}.`,
    heroImage: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=1600&q=80',
    aboutText: `India's ${topicId.replace(/-/g, ' ')} is a vital part of its cultural identity, shaped by centuries of tradition and innovation.`,
    itemsIntro: 'Discover the key elements of this topic.',
    items: [],
    subThemes: [],
    didYouKnow: ['This section is being populated with rich archival data from the Ministry of Culture.']
  };

  useEffect(() => { window.scrollTo(0, 0); }, [topicId]);

  return (
    <div className="min-h-screen bg-[#FDFCFB]" style={{ fontFamily: 'Georgia, serif' }}>
      <Navbar />

      {/* ── HERO SECTION ─────────────────────────────────────────────────── */}
      <header className="relative h-[65vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={data.heroImage} alt={data.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3D1418] via-[#3D1418]/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest mb-6">
            <Link to="/" className="hover:text-[#FFC107] transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to={`/explore/${categoryId}`} className="hover:text-[#FFC107] transition-colors">{categoryId}</Link>
            <ChevronRight size={12} />
            <span className="text-[#FFC107]">{data.title}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {data.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-light italic leading-relaxed">
              {data.description}
            </p>
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* ── ABOUT SECTION ────────────────────────────────────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-1">
             <div className="w-1 h-32 bg-[#7B1537] rounded-full mx-auto" />
          </div>
          <div className="lg:col-span-7 space-y-8">
            <h2 className="text-3xl font-bold text-[#3D1418]">The Essence of Tradition</h2>
            <p className="text-lg text-gray-600 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-[#7B1537] first-letter:mr-3 first-letter:float-left">
              {data.aboutText}
            </p>
            <div className="flex gap-4 pt-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-[#7B1537] text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all">
                 Read Archival Stories <BookOpen size={18} />
              </button>
              <button className="flex items-center gap-2 px-6 py-3 border-2 border-[#7B1537] text-[#7B1537] rounded-full text-sm font-bold hover:bg-[#7B1537] hover:text-white transition-all">
                 Share via Portal <Share2 size={18} />
              </button>
            </div>
          </div>
          <div className="lg:col-span-4 bg-[#7B1537] rounded-[2rem] p-10 text-white relative overflow-hidden shadow-2xl">
              <Sparkles className="absolute top-4 right-4 opacity-20" size={40} />
              <h3 className="text-xl font-bold mb-6 text-[#FFC107]">Quick Facts</h3>
              <ul className="space-y-6">
                {data.didYouKnow.map((fact, i) => (
                  <li key={i} className="flex gap-4 items-start group">
                    <span className="w-6 h-6 border border-[#FFC107] rounded-full flex items-center justify-center text-[10px] shrink-0 mt-1">{i+1}</span>
                    <p className="text-sm leading-relaxed text-white/90 group-hover:text-white transition-colors">{fact}</p>
                  </li>
                ))}
              </ul>
          </div>
        </section>

        {/* ── HORIZONTAL CAROUSEL ─────────────────────────────────────────── */}
        {data.items.length > 0 && (
          <section className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
               <div className="space-y-4">
                 <p className="text-[#7B1537] text-xs font-black uppercase tracking-[0.3em]">Featured Collections</p>
                 <h2 className="text-4xl font-bold text-[#3D1418]">{data.itemsIntro}</h2>
               </div>
               <div className="flex gap-2">
                 {data.items.map((_, i) => (
                   <button 
                    key={i}
                    onClick={() => setActiveItemIndex(i)}
                    className={`w-3 h-3 rounded-full transition-all ${activeItemIndex === i ? 'w-10 bg-[#7B1537]' : 'bg-gray-200'}`}
                   />
                 ))}
               </div>
            </div>

            <div className="relative h-[600px] w-full overflow-hidden rounded-[3rem] shadow-2xl border border-gray-100 bg-white">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeItemIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="absolute inset-0 flex flex-col lg:flex-row"
                >
                   <div className="lg:w-3/5 h-1/2 lg:h-full relative overflow-hidden">
                      <img 
                        src={data.items[activeItemIndex].image} 
                        alt={data.items[activeItemIndex].name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/10" />
                   </div>
                   <div className="lg:w-2/5 p-12 lg:p-20 flex flex-col justify-center space-y-8">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[#7B1537]">
                           <MapPin size={16} />
                           <span className="text-xs font-bold uppercase tracking-widest">{data.items[activeItemIndex].location}</span>
                        </div>
                        <h3 className="text-4xl font-bold text-[#3D1418]">{data.items[activeItemIndex].name}</h3>
                      </div>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {data.items[activeItemIndex].description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {data.items[activeItemIndex].tags?.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-[#F5F0EB] text-[#7B1537] text-[10px] font-black uppercase tracking-widest rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button className="flex items-center gap-3 w-fit px-8 py-4 bg-[#3D1418] text-white rounded-full text-sm font-bold hover:bg-[#7B1537] transition-all group">
                         Explore Depth <Play size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                   </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* ── THEMATIC GRID ───────────────────────────────────────────────── */}
        {data.subThemes.length > 0 && (
          <section className="space-y-16">
            <h2 className="text-3xl font-bold text-center text-[#3D1418]">Thematic Explorations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               {data.subThemes.map((theme, i) => (
                 <motion.div 
                   key={i}
                   whileHover={{ y: -10 }}
                   className="group relative h-[400px] rounded-[2.5rem] overflow-hidden shadow-xl"
                 >
                    <img src={theme.image} alt={theme.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute inset-0 p-10 flex flex-col justify-end text-white space-y-4">
                       <h3 className="text-2xl font-bold">{theme.title}</h3>
                       <p className="text-white/80 line-clamp-2 leading-relaxed">{theme.description}</p>
                       <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFC107] hover:gap-4 transition-all">
                          Enter Theme <ChevronRight size={18} />
                       </button>
                    </div>
                 </motion.div>
               ))}
            </div>
          </section>
        )}

        {/* ── BACK NAVIGATION ─────────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row items-center justify-between p-12 bg-[#F5F0EB] rounded-[3rem] border border-[#E8D5C0]">
           <div className="space-y-3 text-center md:text-left mb-8 md:mb-0">
              <h2 className="text-3xl font-bold text-[#3D1418]">Continue Your Journey</h2>
              <p className="text-gray-600">Return to the portal to discover more cultural expressions.</p>
           </div>
           <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to={`/explore/${categoryId}`}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-[#7B1537] text-white rounded-full font-bold text-sm shadow-xl transition-all hover:scale-105"
              >
                <ArrowLeft size={18} /> Back to {categoryId}
              </Link>
              <Link 
                to="/"
                className="flex items-center justify-center gap-3 px-8 py-4 border-2 border-[#3D1418] text-[#3D1418] rounded-full font-bold text-sm transition-all hover:bg-[#3D1418] hover:text-white"
              >
                 Go to Home
              </Link>
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TopicDetail;
