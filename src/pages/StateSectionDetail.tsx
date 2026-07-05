import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { statesData } from '../data/statesData';
import {
  ArrowLeft, MapPin, Palette, Utensils, Landmark,
  Star, Clock, Globe, ChevronRight, BookOpen, Camera, Sparkles
} from 'lucide-react';

// ─── Rich detail data per category + state section ─────────────────────────
const richData: Record<string, {
  hero: string;
  intro: string;
  highlights: { title: string; description: string; image: string; tags?: string[] }[];
  didYouKnow: string[];
  famousFor: string[];
  bestTime?: string;
  quote?: string;
}> = {
  // ── Culture ───────────────────────────────────────────────
  'rajasthan-culture': {
    hero: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80',
    intro: 'Rajasthan is a living museum of festivals, royal courts, and one of India\'s oldest artistic traditions. From the thundering beats of the Nagada drum to the delicate swirls of miniature painting, every corner of this desert state resonates with centuries of cultural pride.',
    highlights: [
      { title: 'Pushkar Camel Fair', description: 'One of world\'s largest camel fairs, held annually in Kartik month. Thousands of camels are traded, and the ghats of Pushkar Lake fill with pilgrims for a sacred dip.', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', tags: ['Festival', 'UNESCO Intangible'] },
      { title: 'Kalbelia Dance', description: 'The serpentine dance of the Kalbelia tribe — listed by UNESCO as Intangible Cultural Heritage. Performers clad in swirling black skirts imitate snake movements with hypnotic exactness.', image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80', tags: ['UNESCO', 'Dance', 'Tribal'] },
      { title: 'Blue Pottery of Jaipur', description: 'A unique Turko-Persian art form adopted by Rajasthan centuries ago. Its distinctive cobalt blue and white glaze on soft-fired dough is unlike any ceramic tradition in India.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', tags: ['Craft', 'GI Tagged'] },
      { title: 'Gangaur Festival', description: 'The most beloved festival of Rajasthani women, celebrating Gauri (Parvati) and Shiva\'s love. Women fast for 18 days and make vibrant clay idols worshipped in colourful processions.', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80', tags: ['Festival', 'Women\'s Tradition'] },
    ],
    didYouKnow: [
      'Jaipur was the world\'s first planned city with a grid layout in 1727.',
      'Rajasthan has over 4000 forts — more than any other region on Earth.',
      'The Kalbelia dance was inscribed by UNESCO in 2010.',
      'Rajasthani puppetry (Katputli) is a 1000-year-old performance art.',
    ],
    famousFor: ['Miniature painting', 'Bandhani tie-dye', 'Meenakari jewellery', 'Kathputli puppetry', 'Phad scroll paintings'],
    bestTime: 'October to March (winter festivals & pleasant weather)',
    quote: '"Rajasthan is not just a state — it is an emotion written in sand, colour, and song."',
  },

  'kerala-culture': {
    hero: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1600&q=80',
    intro: 'Kerala, "God\'s Own Country", is home to Kathakali dance-drama, Theyyam rituals performed by fire, the martial art of Kalaripayattu, and the world\'s largest communal feast — the Onam Sadya. Culture here is inseparable from spirituality.',
    highlights: [
      { title: 'Kathakali', description: 'A 500-year-old classical dance-drama that blends acting, dance, music, and extraordinary facial make-up to narrate stories from the Mahabharata and Ramayana.', image: 'https://images.unsplash.com/photo-1582560475093-ba66accbc424?auto=format&fit=crop&w=800&q=80', tags: ['Classical Dance', 'UNESCO'] },
      { title: 'Onam Harvest Festival', description: 'Kerala\'s most grand festival celebrates the mythical return of King Mahabali. Homes are decorated with Pookalam (flower carpets), and a 26-dish vegetarian feast is served on a banana leaf.', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80', tags: ['Festival', 'Harvest'] },
      { title: 'Theyyam Ritual', description: 'A spirit-possession ritual in North Kerala where performers become gods. The elaborate costumes — some 30 feet tall — and fire-play make Theyyam one of India\'s most visually powerful traditions.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', tags: ['Ritual', 'Tribal', 'Fire'] },
      { title: 'Kalaripayattu', description: 'The world\'s oldest martial art, dating to the 3rd century BCE. Kerala\'s warriors trained in deep pits (kalari), and this art influenced Bruce Lee\'s philosophy and modern yoga.', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', tags: ['Martial Art', 'Ancient'] },
    ],
    didYouKnow: [
      'Kalaripayattu is considered the mother of all martial arts.',
      'Kerala has a 100% literacy rate — the highest in India.',
      'Onam Sadya serves 26 vegetarian dishes on a single banana leaf.',
      'The Snake Boat Race (Vallam Kali) draws over 100,000 spectators.',
    ],
    famousFor: ['Kathakali', 'Mohiniyattam', 'Kalaripayattu', 'Theyyam', 'Tholpavakoothu shadow puppetry'],
    bestTime: 'August–September (Onam season), November–February (pleasant)',
    quote: '"Kerala teaches you that the divine and the human share the same stage."',
  },

  // ── Tourism ──────────────────────────────────────────────
  'rajasthan-tourism': {
    hero: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1600&q=80',
    intro: 'Rajasthan is India\'s largest state and perhaps its most dramatic. Golden sand dunes roll between grand palaces, blue cities shimmering in the heat, and majestic forts that watch over ancient trade routes.',
    highlights: [
      { title: 'Jaisalmer — The Golden City', description: 'A living fort-city rising from the Thar Desert. The sandstone bastions glow gold at sunset, and inside, havelis with intricate latticework still house families whose ancestors served the Maharawal.', image: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=800&q=80', tags: ['Fort', 'Desert', 'UNESCO'] },
      { title: 'Ranthambore National Park', description: 'One of India\'s best places to spot Bengal tigers in the wild. The ruins of a 10th-century fort loom over the forest, making tiger sightings uniquely cinematic.', image: 'https://images.unsplash.com/photo-1561469372-79a4c5e8d934?auto=format&fit=crop&w=800&q=80', tags: ['Wildlife', 'Tiger Reserve'] },
      { title: 'Udaipur — City of Lakes', description: 'A city that floats on water. The Lake Palace — built on a marble island — the City Palace complex, and Pichola Lake\'s shimmering surface make Udaipur one of the world\'s most romantic destinations.', image: 'https://images.unsplash.com/photo-1569161031678-f33c7f6f79c6?auto=format&fit=crop&w=800&q=80', tags: ['Lakes', 'Palace', 'Romantic'] },
      { title: 'Thar Desert Safari', description: 'Camel rides at dawn through rolling orange dunes, nights under a billion stars, and folk music floating across the sand — the Thar offers a landscape unlike anywhere else in India.', image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80', tags: ['Adventure', 'Desert'] },
    ],
    didYouKnow: [
      'Rajasthan has 3 UNESCO World Heritage Sites.',
      'The Mehrangarh Fort in Jodhpur is one of Asia\'s largest forts.',
      'Jaipur\'s City Palace is still partially inhabited by the royal family.',
      'Rajasthan has more forts and palaces than any Indian state.',
    ],
    famousFor: ['Amber Fort', 'City Palace Jaipur', 'Mehrangarh Fort', 'Ranthambore', 'Jaisalmer Fort', 'Lake Palace Udaipur'],
    bestTime: 'October to March',
  },

  'kerala-tourism': {
    hero: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1600&q=80',
    intro: 'Kerala is a sliver of paradise between the Western Ghats and the Arabian Sea. Backwaters, tea gardens, ayurveda resorts, and pristine beaches make it India\'s most complete tourism destination.',
    highlights: [
      { title: 'Alleppey Backwaters', description: 'A network of 900km of canals, rivers, and lakes woven through rice paddies and coconut palms. Houseboat stays here are among India\'s most iconic travel experiences.', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80', tags: ['Waterways', 'Houseboat'] },
      { title: 'Munnar Tea Gardens', description: 'Rolling hills blanketed in emerald-green tea plants stretching to the horizon. Munnar\'s plantations produce some of India\'s finest Orthodox tea, and the mountain air is impossibly fresh.', image: 'https://images.unsplash.com/photo-1567306226408-4e4e5f1b8c22?auto=format&fit=crop&w=800&q=80', tags: ['Hills', 'Tea', 'Nature'] },
      { title: 'Periyar Wildlife Sanctuary', description: 'Boat safaris on Periyar Lake offer sightings of wild elephants, gaur, and rare birds within a pristine tropical forest reserve.', image: 'https://images.unsplash.com/photo-1561469372-79a4c5e8d934?auto=format&fit=crop&w=800&q=80', tags: ['Wildlife', 'Elephants'] },
      { title: 'Fort Kochi Heritage Walk', description: 'A town that wears its Portuguese, Dutch, and British past openly. Chinese fishing nets, Jew Town spice markets, and colonial-era churches crowd a single charming waterfront.', image: 'https://images.unsplash.com/photo-1595759212546-b9b8d5c36421?auto=format&fit=crop&w=800&q=80', tags: ['Heritage', 'Colonial', 'Fishing'] },
    ],
    didYouKnow: [
      'Kerala has 44 rivers, all flowing westward into the Arabian Sea.',
      'Alleppey\'s backwater network spans 900km.',
      'Kerala receives the first monsoon rains in India every June.',
      'The Periyar Tiger Reserve is also a UNESCO designated biosphere reserve.',
    ],
    famousFor: ['Beaches', 'Backwaters', 'Spice Plantations', 'Ayurveda', 'Wildlife Sanctuaries'],
    bestTime: 'September to March (post-monsoon)',
  },

  // ── Food ─────────────────────────────────────────────────
  'rajasthan-food': {
    hero: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=80',
    intro: 'Rajasthani cuisine was developed by warrior-clansmen who needed food that kept well in scorching desert heat without refrigeration. The result is bold, ghee-rich, spiced cooking that is unlike anywhere else in India.',
    highlights: [
      { title: 'Dal Baati Churma', description: 'The soul of Rajasthani cooking — baked wheat dumplings (baati) served with five-lentil dal and sweetened churma. The dish embodies Rajasthan\'s philosophy: simple ingredients, maximum flavour.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80', tags: ['Vegetarian', 'Iconic'] },
      { title: 'Laal Maas', description: 'A fiery red mutton curry made with Mathania chillies — a variety grown only in Rajasthan. Originally a royal shikar dish, it is now a proud symbol of Marwari hospitality.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?auto=format&fit=crop&w=800&q=80', tags: ['Non-Veg', 'Royal', 'Spicy'] },
      { title: 'Ker Sangri', description: 'A unique desert vegetable preparation using dried wild berries (ker) and dried beans (sangri) — ingredients that grow in the Thar and need no refrigeration. The ultimate desert-survival cuisine.', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80', tags: ['Traditional', 'Desert Cuisine'] },
      { title: 'Ghevar — The Royal Sweet', description: 'A honeycomb-textured disc made from flour and saturated in sugar syrup. Ghevar is the definitive sweet of Rajasthan, and its making is an art form passed through generations.', image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=800&q=80', tags: ['Sweet', 'Festival Food'] },
    ],
    didYouKnow: [
      'Rajasthani food traditionally uses no water — only milk, butter, and ghee.',
      'Mathania chillies from Rajasthan are one of India\'s most prized GI-tagged spices.',
      'The desert diet historically included no green vegetables — making ker sangri a staple.',
      'Jaipur\'s Rawat Misthan Bhandar makes 20,000 kachoris every morning.',
    ],
    famousFor: ['Dal Baati Churma', 'Laal Maas', 'Gatte ki Sabzi', 'Pyaaz Kachori', 'Ghevar', 'Mawa Kachori'],
    bestTime: 'Any time — the cuisine is year-round',
  },

  'kerala-food': {
    hero: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1600&q=80',
    intro: 'Kerala\'s cuisine is shaped by its geography. Coconut, curry leaves, black pepper, and fresh seafood from the Arabian Sea define a cooking tradition that is aromatic, tropical, and deeply satisfying.',
    highlights: [
      { title: 'Sadya — The Grand Feast', description: 'Kerala\'s 26-dish vegetarian banquet served on a banana leaf. Rice, avial, olan, thoran, payasam — arranged in a precise cultural order that has nothing changed in 2000 years.', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80', tags: ['Vegetarian', 'Feast', 'Traditional'] },
      { title: 'Kerala Fish Curry', description: 'Made in a clay pot with raw mango, coconut milk, and an aromatic spice blend — this curry is the taste of Kerala\'s coastline. Kingfish, sardines, and tiger prawns each have their own regional variation.', image: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=800&q=80', tags: ['Seafood', 'Coastal'] },
      { title: 'Appam & Stew', description: 'A lacy rice-flour pancake with a soft, spongy centre paired with a mild coconut milk stew. The contrast of textures makes this perhaps Kerala\'s most beloved breakfast combination.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?auto=format&fit=crop&w=800&q=80', tags: ['Breakfast', 'Vegetarian'] },
      { title: 'Malabar Biryani', description: 'Distinguished by its Kaima rice, rose water, and dry fruits, the Malabar Biryani is lighter and more fragrant than its Hyderabadi cousin. It reflects the Arab and Persian trading influence on northern Kerala.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80', tags: ['Rice', 'Malabar', 'Non-Veg'] },
    ],
    didYouKnow: [
      'Black pepper from Kerala was once worth its weight in gold in medieval Europe.',
      'Kerala uses fresh coconut in almost every dish — it has 32 million coconut trees.',
      'The Onam Sadya has exactly 26 dishes — each with a precise placement on the leaf.',
      'Puttu is eaten for breakfast by 90% of Keralites every single day.',
    ],
    famousFor: ['Sadya', 'Fish Curry', 'Appam', 'Puttu and Kadala', 'Malabar Biryani', 'Karimeen Pollichathu'],
    bestTime: 'August (Onam season for authentic Sadya)',
  },

  // ── History ──────────────────────────────────────────────
  'rajasthan-history': {
    hero: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1600&q=80',
    intro: 'Rajasthan\'s history is a saga of warrior clans, epic battles, love stories that became legend, and the construction of forts that defied armies. The Rajputs who ruled here created a civilisation as magnificent as anything in the medieval world.',
    highlights: [
      { title: 'The Rajput Kingdoms', description: 'For nearly 1,000 years, the Rajput clans — Rathores of Marwar, Sisodias of Mewar, Kachwaha of Amber — ruled independent kingdoms. Their code of chivalry (Rajput Dharam) shaped northern India\'s culture permanently.', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80', tags: ['Rajputs', 'Medieval', 'Kingdoms'] },
      { title: 'Battle of Haldighati (1576)', description: 'The legendary clash between Maharana Pratap of Mewar and Akbar\'s Mughal army. Though strategic, Pratap\'s refusal to surrender became Rajasthan\'s most celebrated act of defiance.', image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80', tags: ['Battle', 'Maharana Pratap'] },
      { title: 'Jauhar — The Supreme Sacrifice', description: 'When Rajput forts fell, women performed Jauhar — self-immolation to protect honour. Rani Padmini of Chittorgarh is the most celebrated — later immortalised in Padmaavat.', image: 'https://images.unsplash.com/photo-1569161031678-f33c7f6f79c6?auto=format&fit=crop&w=800&q=80', tags: ['History', 'Chittorgarh'] },
      { title: 'Mughal-Rajput Alliance', description: 'Not all history was warfare. Akbar\'s marriage to Jodha Bai (Harkha Bai) of Amber cemented the most consequential Mughal-Rajput alliance. Raja Man Singh became Akbar\'s most trusted general.', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', tags: ['Mughal', 'Alliance'] },
    ],
    didYouKnow: [
      'Chittorgarh Fort is the largest fort in Asia, covering 700 acres.',
      'Maharana Pratap\'s horse Chetak is as celebrated in Rajasthani lore as the king himself.',
      'Rajasthan was formed from 22 princely states after Independence in 1949.',
      'The city of Jaipur was designed with extraordinary urban planning in 1727 by Sawai Jai Singh II.',
    ],
    famousFor: ['Chittorgarh Fort', 'Haldighati', 'Amber Fort', 'Junagarh Fort', 'Mehrangarh Fort'],
    bestTime: 'October to March (cooler for sightseeing)',
  },

  'kerala-history': {
    hero: 'https://images.unsplash.com/photo-1595759212546-b9b8d5c36421?auto=format&fit=crop&w=1600&q=80',
    intro: 'Kerala\'s history is that of a seafaring spice kingdom that traded with Rome, Arabia, China, and Portugal. It was the original globalisation hub — and its tolerance of diverse religions and cultures is unmatched in Indian history.',
    highlights: [
      { title: 'The Spice Trade Empire', description: 'Kerala\'s black pepper, cardamom, and cinnamon drove the Age of Exploration. Vasco da Gama landed in Kozhikode (Calicut) in 1498 because the Portuguese wanted direct access to Kerala\'s spices.', image: 'https://images.unsplash.com/photo-1595759212546-b9b8d5c36421?auto=format&fit=crop&w=800&q=80', tags: ['Trade', 'Colonial', 'Spice Route'] },
      { title: 'The Zamorin of Calicut', description: 'The Zamorins were one of South India\'s most powerful dynasties, controlling the entire Malabar Coast spice trade. Their navy — using kadal (sea) warriors — repelled multiple Portuguese invasions.', image: 'https://images.unsplash.com/photo-1567306226408-4e4e5f1b8c22?auto=format&fit=crop&w=800&q=80', tags: ['Kingdom', 'Medieval'] },
      { title: 'St. Thomas and Christianity', description: 'According to tradition, St. Thomas the Apostle arrived in Kerala in 52 CE — making the Kerala Christian community one of the oldest in the world. The Thrissur church built by him still stands.', image: 'https://images.unsplash.com/photo-1582560475093-ba66accbc424?auto=format&fit=crop&w=800&q=80', tags: ['Religion', 'Christianity'] },
      { title: 'Social Reform Movement', description: 'In the early 20th century, Sree Narayana Guru led the most powerful low-caste emancipation movement in India. His "One Caste, One Religion, One God" philosophy reshaped Kerala\'s society before Independence.', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', tags: ['Reform', 'Modern History'] },
    ],
    didYouKnow: [
      'Kerala had trade relations with Rome and Arabia 2,000 years ago.',
      'The oldest Jewish synagogue in the Commonwealth stands in Kochi (1568).',
      'Vasco da Gama is buried in Kochi — his original tomb is in the St. Francis Church.',
      'Kerala\'s library movement (1975) created the highest library density of any Indian state.',
    ],
    famousFor: ['Mattancherry Palace', 'Paradesi Synagogue', 'Fort Kochi', 'Bekal Fort', 'Sree Padmanabhaswamy Temple'],
    bestTime: 'November to February',
  },
};

// generate for remaining states dynamically from statesData
const getStateSection = (stateId: string, sectionId: string) => {
  const key = `${stateId}-${sectionId}`;
  if (richData[key]) return richData[key];

  const state = (statesData as any)[stateId];
  if (!state) return null;
  const section = state.sections?.find((s: any) => s.id === sectionId);
  if (!section) return null;

  return {
    hero: section.image || state.heroImage,
    intro: section.content,
    highlights: [] as { title: string; description: string; image: string; tags?: string[] }[],
    didYouKnow: [] as string[],
    famousFor: (state.cuisine || []) as string[],
    bestTime: undefined as string | undefined,
    quote: undefined as string | undefined,
  };
};

const categoryMeta: Record<string, { title: string; icon: any; color: string; accent: string }> = {
  culture:  { title: 'Culture & Traditions', icon: Palette,   color: 'text-saffron',    accent: 'bg-saffron' },
  tourism:  { title: 'Tourism & Travel',     icon: MapPin,    color: 'text-emerald-600', accent: 'bg-emerald-600' },
  food:     { title: 'Food & Cuisine',       icon: Utensils,  color: 'text-amber-600',   accent: 'bg-amber-600' },
  history:  { title: 'History & Heritage',   icon: Landmark,  color: 'text-indigo-600',  accent: 'bg-indigo-600' },
};

// ─── Component ───────────────────────────────────────────────────────────────
const StateSectionDetail = () => {
  const { stateId = '', sectionId = '' } = useParams<{ stateId: string; sectionId: string }>();
  const state = (statesData as any)[stateId];
  const data = getStateSection(stateId, sectionId);
  const meta = categoryMeta[sectionId] || categoryMeta.culture;
  const Icon = meta.icon;

  useEffect(() => { window.scrollTo(0, 0); }, [stateId, sectionId]);

  if (!state || !data) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-xl text-gray-500">Page not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCF8]">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <header className="relative h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={data.hero} alt={state.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest mb-6">
            <Link to="/" className="hover:text-saffron transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to={`/state/${stateId}`} className="hover:text-saffron transition-colors">{state.name}</Link>
            <ChevronRight size={14} />
            <span className="text-saffron">{meta.title}</span>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className={`p-3 ${meta.accent}/20 backdrop-blur-md rounded-2xl border border-white/10`}>
              <Icon size={28} className={meta.color} />
            </div>
            <span className={`text-xs font-black uppercase tracking-widest ${meta.color}`}>{meta.title}</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-serif font-black text-white leading-tight mb-6">
            {state.name}
          </h1>
          <p className="text-xl text-white/70 max-w-3xl font-light leading-relaxed italic">
            {data.quote || `A deep exploration of ${state.name}'s ${meta.title.toLowerCase()}.`}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-24 w-full space-y-32">

        {/* ── INTRO ─────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center"
        >
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-16 ${meta.accent} rounded-full`} />
              <h2 className="text-4xl md:text-5xl font-serif font-black text-navy">The Full Story</h2>
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">{data.intro}</p>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {data.bestTime && (
              <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4">
                <Clock className="text-saffron mt-1 shrink-0" size={20} />
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Best Time to Visit</p>
                  <p className="font-bold text-navy">{data.bestTime}</p>
                </div>
              </div>
            )}
            <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4">
              <Star className="text-saffron mt-1 shrink-0" size={20} />
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Famous For</p>
                <div className="flex flex-wrap gap-2">
                  {data.famousFor.map((f: string) => (
                    <span key={f} className="px-3 py-1 bg-saffron/10 text-saffron text-xs font-bold rounded-full">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ── HIGHLIGHTS GRID ───────────────────────────────── */}
        {data.highlights.length > 0 && (
          <section className="space-y-12">
            <div className="flex items-center gap-4">
              <Camera size={28} className="text-saffron" />
              <h2 className="text-4xl font-serif font-black text-navy">Highlights</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {data.highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white rounded-[3rem] overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={h.image}
                      alt={h.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                    <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                      {h.tags?.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-serif font-black text-navy group-hover:text-saffron transition-colors">{h.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{h.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── DID YOU KNOW ──────────────────────────────────── */}
        {data.didYouKnow.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-navy rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
              <Sparkles size={200} />
            </div>
            <div className="flex items-center gap-4 mb-12">
              <BookOpen className="text-saffron" size={32} />
              <h2 className="text-4xl font-serif font-black">Did You Know?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.didYouKnow.map((fact, i) => (
                <div key={i} className="flex items-start gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <span className="text-3xl font-black text-saffron/40 font-serif shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-blue-100/80 leading-relaxed font-medium">{fact}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* ── IMAGE GALLERY ─────────────────────────────────── */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <Camera size={28} className="text-saffron" />
            <h2 className="text-4xl font-serif font-black text-navy">Visual Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              data.hero,
              ...(data.highlights.map(h => h.image)),
              state.heroImage,
            ].filter(Boolean).slice(0, 6).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative overflow-hidden rounded-3xl ${i === 0 ? 'md:col-span-2 md:row-span-2 h-80 md:h-auto' : 'h-48'} group cursor-pointer`}
              >
                <img src={img} alt={`${state.name} ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── BACK NAVIGATION ───────────────────────────────── */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
          <div className="space-y-2">
            <p className="text-xs font-black uppercase tracking-widest text-gray-400">Continue Exploring</p>
            <p className="text-2xl font-serif font-bold text-navy">Discover more of {state.name}</p>
          </div>
          <div className="flex gap-4">
            <Link
              to={`/state/${stateId}`}
              className="flex items-center gap-3 px-8 py-4 bg-navy text-white rounded-full font-black text-sm uppercase tracking-widest hover:bg-saffron transition-all"
            >
              <ArrowLeft size={18} /> Back to {state.name}
            </Link>
            <Link
              to="/map"
              className="flex items-center gap-3 px-8 py-4 border-2 border-navy text-navy rounded-full font-black text-sm uppercase tracking-widest hover:bg-navy hover:text-white transition-all"
            >
              India Map <Globe size={18} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StateSectionDetail;
