
import { Camera, Music, Utensils, History } from 'lucide-react';

export interface SectionContent {
    id: string;
    title: string;
    icon: any;
    content: string;
    image?: string;
}

export interface StateData {
    id: string;
    name: string;
    description: string;
    capital: string;
    language: string;
    population: string;
    heroImage: string;
    majorCities: string[];
    districts: string[];
    sections: SectionContent[];
}

export const statesData: Record<string, StateData> = {
    "rajasthan": {
        id: "rajasthan",
        name: "Rajasthan",
        description: "Rajasthan, the 'Land of Kings', is a tapestry of vivid colors, majestic forts, and timeless traditions. It is India's largest state, where every stone tells a story of valor and every desert breeze carries a folk song. From the shimmering sands of the Thar Desert to the lush Aravali hills, Rajasthan offers a sensory explosion of culture, architecture, and hospitality (Atithi Devo Bhava).",
        capital: "Jaipur (The Pink City)",
        language: "Hindi, Marwari, Rajasthani",
        population: "81 Million+",
        heroImage: "https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Jaipur", "Jodhpur", "Udaipur", "Jaisalmer", "Bikaner", "Ajmer", "Pushkar"],
        districts: ["Jaipur", "Jodhpur", "Udaipur", "Jaisalmer", "Ajmer", "Alwar", "Bikaner", "Bhilwara", "Sanchore", "Kotputli-Behror", "Churu", "Dausa", "Dholpur", "Hanumangarh", "Jhunjhunu", "Nagaur", "Pali", "Sikar", "Sirohi", "Tonk"],
        sections: [
            {
                id: "tourism",
                title: "Tourism & Architectural Marvels",
                icon: Camera,
                content: "Rajasthan is home to several UNESCO World Heritage sites. The Hill Forts of Rajasthan—including Amer, Chittorgarh, and Kumbhalgarh—are architectural masterpieces. The 'Pink City' of Jaipur features the intricate Hawa Mahal and the astronomical wonder Jantar Mantar. Udaipur, the 'City of Lakes', offers the ethereal Lake Palace, while Jaisalmer's 'Golden Fort' rises like a sandcastle from the desert.",
                image: "https://images.unsplash.com/photo-1599661046289-e318878417cc?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Vibrancy in Every Hue: Culture & Traditions",
                icon: Music,
                content: "The culture of Rajasthan is defined by its vibrant festivals and folk arts. The Ghoomar dance of Bhil origin and the acrobatic Kalbelia (Snake Charmer dance) are world-famous. Folk music, featuring instruments like the Sarangi, Kamayacha, and Khartal, echoes through the desert nights. Festivals like the Pushkar Camel Fair, Desert Festival in Jaisalmer, and Teej in Jaipur transform the landscape into a carnival of colors.",
                image: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Culinary Heritage: A Royal Feast",
                icon: Utensils,
                content: "Rajasthani cuisine is a reflection of its arid environment and royal heritage. Dal Baati Churma—a combination of lentils, hard wheat rolls, and sweetened crushed wheat—is the signature dish. Other iconic dishes include Laal Maas (fiery mutton curry), Gatte ki Sabzi, and Ker Sangri. For dessert, the syrupy Ghevar from Jaipur and Mawa Kachori from Jodhpur are legendary.",
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "A Legacy of Bravery: History",
                icon: History,
                content: "History in Rajasthan is synonymous with the Rajputs—a warrior clan known for their strict code of chivalry and honor. The state was once a collection of princely states, each with its own lineage and legends. From the resistance against invaders to the grand alliances of the Mughal era, Rajasthan's history is a saga of legendary kings like Maharana Pratap and Prithviraj Chauhan.",
                image: "https://images.unsplash.com/photo-1599661046289-e318878417cc?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "ladakh": {
        id: "ladakh",
        name: "Ladakh",
        description: "Ladakh, the 'Land of High Passes', is a mystical union territory nestled in the Karakoram and Himalayan ranges. Known for its starkly beautiful landscapes, crystal-clear high-altitude lakes, and deep-rooted Tibetan Buddhist culture, it is a place where prayer flags flutter against a deep blue sky and ancient monasteries cling to craggy cliffs.",
        capital: "Leh, Kargil",
        language: "Ladakhi, Tibetan, Hindi, English",
        population: "300,000+",
        heroImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Leh", "Kargil", "Diskit", "Padum"],
        districts: ["Leh", "Kargil"],
        sections: [
            {
                id: "tourism",
                title: "The Roof of the World: Tourism",
                icon: Camera,
                content: "Ladakh's landscape is breathtaking. Pangong Tso and Tso Moriri lakes are high-altitude wonders known for their changing colors. The Nubra Valley offers a unique experience with its double-humped Bactrian camels and sand dunes. Monasteries like Thiksey, Hemis, and Diskit are spiritual anchors and architectural gems.",
                image: "https://images.unsplash.com/photo-1544994474-42b992f036bd?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Spirit of the Himalayas: Culture",
                icon: Music,
                content: "Ladakhi culture is heavily influenced by Tibetan Buddhism. The Hemis Festival, with its vibrant Cham (masked) dances, is a major celebration. The locals are known for their warm hospitality and simple lifestyle. Prayer wheels, chortens, and mani walls are omnipresent features of the cultural landscape.",
                image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "High Altitude Flavors: Cuisine",
                icon: Utensils,
                content: "Ladakhi food is hearty and warming. Thukpa (noodle soup) and Skyu (traditional pasta stew) are staples. Momos (steamed dumplings) are extremely popular. Butter Tea (Gur-Gur Chai) is a unique beverage essential for the cold climate.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Silk Route & Monasteries: History",
                icon: History,
                content: "Ladakh was once an independent kingdom and a vital hub on the ancient Silk Route connecting India with Central Asia and Tibet. Its history is marked by the spread of Buddhism and its strategic importance in Himalayan trade and geopolitics. It became a Union Territory in 2019.",
                image: "https://images.unsplash.com/photo-1620760447386-77884ea3899f?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "kerala": {
        id: "kerala",
        name: "Kerala",
        description: "Known as 'God's Own Country', Kerala is a tropical paradise where nature's bounty meets deep cultural heritage. This narrow strip of land along the Malabar Coast is world-renowned for its serene backwaters, emerald-green hills of the Western Ghats, and a social fabric that emphasizes education, health, and communal harmony.",
        capital: "Thiruvananthapuram",
        language: "Malayalam",
        population: "35 Million+",
        heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Alappuzha", "Munnar"],
        districts: ["Thiruvananthapuram", "Kollam", "Pathanamthitta", "Alappuzha", "Kottayam", "Idukki", "Ernakulam", "Thrissur", "Palakkad", "Malappuram", "Kozhikode", "Wayanad", "Kannur", "Kasaragod"],
        sections: [
            {
                id: "tourism",
                title: "Emerald Landscapes: Tourism",
                icon: Camera,
                content: "Kerala's backwaters in Alappuzha (Alleppey) and Kumarakom offer a soul-soothing experience in traditional houseboats. Munnar's sprawling tea gardens and Wayanad's forests are a treat for nature lovers. Kochi (Cochin) showcases a blend of colonial history and modern vibracy, famous for its Chinese fishing nets.",
                image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Classical Majesty: Art & Culture",
                icon: Music,
                content: "Home to the world-famous Kathakali dance-drama, known for its elaborate costumes and intense facial expressions. Mohiniyattam and Kalaripayattu (one of the oldest martial arts) are treasures of Kerala's heritage. The state is also a global hub for Ayurveda, the ancient science of healing.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Spices & Seafood: Kerala Cuisine",
                icon: Utensils,
                content: "Kerala cuisine is a flavorful journey featuring coconut, rice, and an array of spices. The Kerala Sadya, a vegetarian feast served on a banana leaf, is a culinary highlight. Non-vegetarian favorites include Karimeen Pollichathu (pearl spot fish) and Malabar Parotta with chicken curry.",
                image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "The Spice Coast: History",
                icon: History,
                content: "Kerala has been a global center for the spice trade since antiquity, attracting Romans, Arabs, Chinese, and Europeans. It was here that Vasco da Gama first landed in 1498, marking the beginning of the colonial era in India. Its history is a rich blend of diverse cultures living in harmony.",
                image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "chhattisgarh": {
        id: "chhattisgarh",
        name: "Chhattisgarh",
        description: "Chhattisgarh, the 'Heart of India', is a land of dense forests, ancient temples, and vibrant tribal traditions. Known for its rich mineral wealth and the stunning Chitrakote Falls, it is a region where the rhythm of life is deeply connected to the natural world and the spirit of the earth.",
        capital: "Raipur",
        language: "Chhattisgarhi, Hindi",
        population: "29 Million+",
        heroImage: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Jagdalpur"],
        districts: ["Raipur", "Durg", "Bilaspur", "Korba", "Bastar", "Raigarh", "Sakti", "Dhamtari", "Mahasamund", "Kanker", "Kondagaon", "Narayanpur", "Sukma", "Dantewada"],
        sections: [
            {
                id: "tourism",
                title: "Niagara of India & Jungle Retreats: Tourism",
                icon: Camera,
                content: "Chitrakote Falls, the largest waterfall in India, is often compared to Niagara. The Bastar region offers an immersive experience of tribal culture and dense forests. The ancient stone temples of Sirpur and the Bhoramdeo Temple, known as the 'Khajuraho of Chhattisgarh', are archaeological marvels.",
                image: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Tribal Festivals & Panthi Dance: Culture",
                icon: Music,
                content: "The culture of Chhattisgarh is dominated by its various tribes, including the Gonds and Baigas. Bastar Dussehra is the longest-celebrated festival in the world. Panthi and Pandavani are unique folk art forms that narrate heroic tales through music and dance.",
                image: "https://images.unsplash.com/photo-1544994474-42b992f036bd?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Forest Bounty: Cuisine",
                icon: Utensils,
                content: "Chhattisgarhi cuisine is simple and wholesome, using rice, lentils, and forest produce. Fara (steamed rice dumplings) and Amat (tangy mixed vegetable soup) are popular. The use of Mahua flowers and various forest berries gives the local food its unique flavor profile.",
                image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Mahakoshal Legacy: History",
                icon: History,
                content: "Anciently known as South Kosala, the region has been mentioned in the Ramayana. It was ruled by the Kalachuris and various tribal kingdoms before becoming part of the Maratha Empire. In 2000, it was carved out of Madhya Pradesh to preserve its unique socio-cultural identity.",
                image: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "haryana": {
        id: "haryana",
        name: "Haryana",
        description: "Haryana, the 'Abode of God', is a land of valor, Vedic heritage, and soaring modern aspirations. Surround the national capital, it is a state that serves as the legendary battlefield where the Mahabharata was fought and is today a leading industrial and agricultural powerhouse of India.",
        capital: "Chandigarh",
        language: "Haryanvi, Hindi",
        population: "27 Million+",
        heroImage: "https://images.unsplash.com/photo-1603202166373-f111867dd11a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Kurukshetra"],
        districts: ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
        sections: [
            {
                id: "tourism",
                title: "The Battleground of History: Tourism",
                icon: Camera,
                content: "Kurukshetra, the site of the Great War in the Mahabharata and the place where the Bhagavad Gita was spoken, is a major spiritual destination. Gurugram is a global hub of modern architecture and nightlife. The historical stepwells of Baoli Ghaus Ali Shah and the Surajkund crafts fair are major attractions.",
                image: "https://images.unsplash.com/photo-1603202166373-f111867dd11a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Haryanvi Swag & Folk Lore: Culture",
                icon: Music,
                content: "Haryanvi culture is known for its robust character and earthy humor. Saang is a popular form of folk theatre. The state has a strong tradition of wrestling and sports, producing many of India's top athletes. Traditional festivals like Teej and Sanjhi are celebrated with local folk songs.",
                image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Milk & Grains: Cuisine",
                icon: Utensils,
                content: "Haryana food is simple and nutritious. 'Bajra Khichri' and 'Bathua Raita' are traditional winter favorites. The state is India's largest milk producer, so dairy products like 'Malpua' with Rabri and 'Lassi' are integral to every meal.",
                image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Land of the Mahabharata: History",
                icon: History,
                content: "The history of Haryana dates back to the Vedic civilization. It was the heart of the Bharata dynasty and the site of many epoch-defining battles, including the three Battles of Panipat that determined the course of Indian history over centuries.",
                image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "himachal-pradesh": {
        id: "himachal-pradesh",
        name: "Himachal Pradesh",
        description: "Himachal Pradesh, the 'Abode of Snow', is a Himalayan wonderland of mist-draped valleys, crystal lakes, and sacred peaks. It is a land where ancient temples and colorful monasteries perched on mountain cliffs offer a sanctuary for the soul, making it Indias most beloved summer and winter retreat.",
        capital: "Shimla",
        language: "Hindi, Pahari, Kangri",
        population: "7 Million+",
        heroImage: "https://images.unsplash.com/photo-1514222139-b576bb553ed7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Shimla", "Manali", "Dharamshala", "Kullu", "Mandi"],
        districts: ["Shimla", "Kangra", "Mandi", "Solan", "Una", "Hamirpur", "Bilaspur", "Chamba", "Kinnaur", "Kullu", "Lahaul and Spiti", "Sirmaur"],
        sections: [
            {
                id: "tourism",
                title: "Valleys of the Gods: Tourism",
                icon: Camera,
                content: "Shimla, the former 'Summer Capital' of British India, is famous for its Mall Road and colonial charm. Manali and the Rohtang Pass offer stunning mountain views and adventure sports. Spiti Valley provides a surreal, barren Himalayan landscape. Dharamshala is the spiritual home of the Tibetan community in exile.",
                image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Pahari Melodies & Festivals: Culture",
                icon: Music,
                content: "Pahari culture is a unique blend of Hindu and Buddhist traditions. The Kullu Dussehra is a grand, week-long celebration. Nati is a graceful folk dance performed across the state. The intricate Kangra miniature paintings and colorful Chamba Rumals are world-renowned art forms.",
                image: "https://images.unsplash.com/photo-1598449334855-6366050b923a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Himalayan Harvest: Cuisine",
                icon: Utensils,
                content: "Himachali cuisine is known for its slow-cooked, nutritious dishes. 'Dham' is a traditional festive meal served on leaf plates. Siddu (steamed bread), Madra (chickpea curry in yogurt), and delicious apple-based desserts are staples of the mountain diet.",
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Princely Hills: History",
                icon: History,
                content: "The history of Himachal comprises various small princely states known as the 'Hill States'. It was significantly influenced by the Gurkhas and later by the British, who chose its cool climates for their resorts. It achieved full statehood in 1971.",
                image: "https://images.unsplash.com/photo-1514222139-b576bb553ed7?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "jharkhand": {
        id: "jharkhand",
        name: "Jharkhand",
        description: "Jharkhand, the 'Land of Forests', is Indias mineral heartland and a cradle of ancient tribal heritage. A region of rugged plateaus, breathtaking waterfalls, and a strong identity rooted in the land, it is a place where nature's subterranean riches meet a vibrant, resilient human spirit.",
        capital: "Ranchi",
        language: "Santhali, Mundari, Hindi",
        population: "33 Million+",
        heroImage: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Jamshedpur", "Ranchi", "Dhanbad", "Bokaro", "Deoghar"],
        districts: ["Ranchi", "Dhanbad", "Jamshedpur (East Singhbhum)", "Bokaro", "Deoghar", "Hazaribagh", "Dumka", "Giridih", "Godda", "Gumla", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu"],
        sections: [
            {
                id: "tourism",
                title: "Waterfalls & Sacred Peaks: Tourism",
                icon: Camera,
                content: "Hundru and Jonha Falls in Ranchi are stunning manifestations of nature. The Baidyanath Temple in Deoghar is one of the 12 Jyotirlingas and a major pilgrimage site. Netarhat, known as the 'Queen of Chotanagpur', offers beautiful sunrises and cool mountain breezes.",
                image: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Tribal Resilience: Culture",
                icon: Music,
                content: "Jharkhand is home to over 30 tribal groups, including the Santhals and Mundas. Sarhul is the most important tribal festival, celebrating the blossoming of the Sal trees. Chhau dance, known for its majestic masks and powerful movements, is a major cultural export.",
                image: "https://images.unsplash.com/photo-1544994474-42b992f036bd?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Indigenous Tastes: Cuisine",
                icon: Utensils,
                content: "The cuisine is wholesome and uses localized grains like Madua (finger millet). Dhuska (deep-fried rice pancake) served with potato curry is a beloved breakfast. Pua and various types of forest-grown mushrooms are seasonal delicacies.",
                image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Resistance & Resources: History",
                icon: History,
                content: "Jharkhand's history is a saga of tribal resistance and identity. The Santhal Rebellion of 1855, led by Sidho and Kanhu, was one of the earliest major uprisings against British rule. The state achieved its long-cherished dream of separate statehood in 2000 to better protect its unique tribal heritage and resource wealth.",
                image: "https://images.unsplash.com/photo-1594991585257-8ae38f420717?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "karnataka": {
        id: "karnataka",
        name: "Karnataka",
        description: "Karnataka, the 'Land of Sandalwood', is a majestic blend of Silicon Valley innovation and ancient stone-carved history. From the Tech hubs of Bengaluru to the haunting ruins of Hampi, it is a state that offers a diverse panorama of high-tech progress, misty hill stations, and some of India's most profound architectural legacies.",
        capital: "Bengaluru",
        language: "Kannada",
        population: "61 Million+",
        heroImage: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Bengaluru", "Mysuru", "Hubballi-Dharwad", "Mangaluru", "Belagavi", "Hampi"],
        districts: ["Bengaluru Rural", "Bengaluru Urban", "Mysuru", "Mangaluru (Dakshina Kannada)", "Udupi", "Hubli-Dharwad", "Ballari", "Shivamogga", "Bagalkote", "Belagavi", "Bidar", "Chamarajanagar", "Chikkaballapura", "Chikkamagaluru", "Chitradurga", "Davanagere", "Gadag", "Hassan", "Haveri", "Kalaburagi"],
        sections: [
            {
                id: "tourism",
                title: "Imperial Ruins & Coffee Hills: Tourism",
                icon: Camera,
                content: "Hampi, the capital of the Vijayanagara Empire, is a breathtaking UNESCO world heritage site. The Mysore Palace is a masterpiece of Indo-Saracenic architecture. Coorg (Kodagu) and Chikmagalur offer world-class coffee plantations and misty mountain escapes. The monolithic statue of Gommateshwara in Shravanabelagola is a spiritual wonder.",
                image: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Yakshagana & Heritage: Culture",
                icon: Music,
                content: "Yakshagana, a vibrant folk theatre form, is the cultural heart of coastal Karnataka. The Dasara festival in Mysuru remains a grand spectacle of royal tradition. The state is a major center for Carnatic music and has a rich heritage of literature, with the highest number of Jnanpith awards in India.",
                image: "https://images.unsplash.com/photo-1601833543669-80907920197d?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Diverse Tastes: Cuisine",
                icon: Utensils,
                content: "Karnataka's cuisine ranges from the mild and healthy Bisi Bele Bath and Mysore Pak to the spicy seafood of Mangaluru and the robust Jowar rotis of North Karnataka. Udupi cuisine, famous worldwide for its Dosas and Idlis, originated in the coastal town of Udupi.",
                image: "https://images.unsplash.com/photo-1603533400551-70bf89a16c31?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Dynasties of the South: History",
                icon: History,
                content: "The history of Karnataka is shaped by powerful empires like the Kadambas, Chalukyas, Rashtrakutas, and the glorious Vijayanagara Empire. It was also the seat of the Kingdom of Mysore under Hyder Ali and Tipu Sultan, who famously resisted British expansion in South India.",
                image: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "madhya-pradesh": {
        id: "madhya-pradesh",
        name: "Madhya Pradesh",
        description: "Madhya Pradesh, the 'Central Province', is a treasure trove of ancient heritage, dense jungles, and some of India's most stunning architectural wonders. From the world-famous carvings of Khajuraho to the tiger-filled forests of Kanha, it is a land that sits at the very crossroads of India's history and natural wildness.",
        capital: "Bhopal",
        language: "Hindi",
        population: "72 Million+",
        heroImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Indore", "Bhopal", "Gwalior", "Jabalpur", "Ujjain"],
        districts: ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Rewa", "Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia"],
        sections: [
            {
                id: "tourism",
                title: "Carvings & Corridors: Tourism",
                icon: Camera,
                content: "The Khajuraho Group of Monuments is a UNESCO world heritage site known for its exquisite carvings. Kanha and Bandhavgarh National Parks offer some of the best tiger sightings in the world. The Sanchi Stupa is one of the oldest stone structures in India. The temple town of Ujjain and the historical Gwalior Fort are essential stops.",
                image: "https://images.unsplash.com/photo-1620808794823-649f87f65020?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Festivals of Light & Sound: Culture",
                icon: Music,
                content: "Madhya Pradesh is famous for its vibrant folk arts, including Gond painting. The Khajuraho Dance Festival attracts world-class performers. The Kumbh Mela in Ujjain is a massive spiritual gathering. The state has a deep heritage of classical music and poetry, celebrated in many gharanas.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Spicy & Sweet: Cuisine",
                icon: Utensils,
                content: "Indore is often called the 'Food Capital of India', famous for its Poha-Jalebi breakfast and the night-time street food stalls of Sarafa. Bhopali Gosht Korma and the various sweets of Gwalior are legendary. The cuisine is a unique blend of Rajasthani, Maharashtrian, and Mughal influences.",
                image: "https://images.unsplash.com/photo-1606491956689-2ea8617f097a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "The Heartland's Saga: History",
                icon: History,
                content: "Home to the ancient rock art of Bhimbetka, dating back over 30,000 years. It was ruled by the Mauryas, Guptas, and various Rajput clans before the rise of the Marathas and the Mughals. Bhopal's history is uniquely marked by a line of female rulers known as the Begums of Bhopal.",
                image: "https://images.unsplash.com/photo-1582531652438-d64700d346ff?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "manipur": {
        id: "manipur",
        name: "Manipur",
        description: "Manipur, the 'Jewel of India', is a land of exquisite natural beauty and profound artistic traditions. From the floating islands of Loktak Lake to the graceful movements of its classical dance, it is a region where history and nature are celebrated through a unique and vibrant cultural prism.",
        capital: "Imphal",
        language: "Meithei (Manipuri)",
        population: "2.8 Million+",
        heroImage: "https://images.unsplash.com/photo-1598449334855-6366050b923a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
        districts: ["Imphal East", "Imphal West", "Thoubal", "Bishnupur", "Churachandpur", "Senapati", "Chandel", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Tengnoupal", "Ukhrul"],
        sections: [
            {
                id: "tourism",
                title: "Floating Lakes & Jewel Hills: Tourism",
                icon: Camera,
                content: "Loktak Lake, the largest freshwater lake in Northeast India, is famous for its 'Phumdis' (floating islands). Keibul Lamjao National Park is the only floating national park in the world and the home of the Sangai (Dancing Deer). The Kangla Fort in Imphal is a major historical and spiritual site for the Manipuri people.",
                image: "https://images.unsplash.com/photo-1598449334855-6366050b923a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Manipuri Dance & Polo: Culture",
                icon: Music,
                content: "Manipuri Raas Leela is one of the eight major Indian classical dance forms, known for its lyrical movements and exquisite costumes. Manipur is also the ancient birthplace of modern Polo (Sagol Kangjei). The traditional 'Ima Keithel' in Imphal is the world's only market run entirely by women.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Indigenous Flavors: Cuisine",
                icon: Utensils,
                content: "Manipuri cuisine is healthy and relies heavily on aromatic herbs and fermented local ingredients. Eromba (mashed vegetables and fish) and Singju (a spicy traditional salad) are staples. The use of 'Kangana' (aromatic pepper) and fermented fish (Ngari) gives the food its distinct character.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Kingdom of Kangleipak: History",
                icon: History,
                content: "Historically known as Kangleipak, Manipur was a sovereign kingdom for over two millennia. It has a rich history of brave warriors and strategic diplomacy. The state played a crucial role in World War II, being the site of the Battle of Imphal, which turned the tide against Japanese expansion in Asia.",
                image: "https://images.unsplash.com/photo-1598449334855-6366050b923a?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "meghalaya": {
        id: "meghalaya",
        name: "Meghalaya",
        description: "Meghalaya, the 'Abode of Clouds', is one of the wettest and most beautiful places on Earth. A land of mist-covered hills, plunging waterfalls, and living root bridges, it is a region where the matrilineal traditions of the Khasi, Jaintia, and Garo tribes create a unique and egalitarian social fabric.",
        capital: "Shillong",
        language: "Khasi, Garo, English",
        population: "3 Million+",
        heroImage: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Shillong", "Tura", "Jowai", "Cherrapunji (Sohra)"],
        districts: ["Shillong", "East Khasi Hills", "West Khasi Hills", "South Khasi Hills", "East Jaintia Hills", "West Jaintia Hills", "East Garo Hills", "West Garo Hills", "South Garo Hills", "North Garo Hills", "South West Garo Hills", "South West Khasi Hills"],
        sections: [
            {
                id: "tourism",
                title: "Living Bridges & Rain Capitals: Tourism",
                icon: Camera,
                content: "Cherrapunji and Mawsynram are famous for being the rainiest places on Earth. The Living Root Bridges, crafted over centuries by the locals, are a unique marvel of bio-engineering. Shillong, the 'Scotland of the East', offers colonial charm and beautiful lakes like Umiam. Mawlynnong is known as Asia's cleanest village.",
                image: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Matrilineal Heritage & Music: Culture",
                icon: Music,
                content: "The culture of Meghalaya is unique for its matrilineal system, where lineage and inheritance are traced through women. Shillong is often called the 'Rock Capital of India' due to its flourishing music scene. The Wangala festival (The 100 Drums Festival) is a grand harvest celebration of the Garo people.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Tribal Zest: Meghalayan Cuisine",
                icon: Utensils,
                content: "Meghalayan food is known for its intense flavors and the use of smoked meats and local vegetables. 'Jadoh' (red rice cooked with pork) is the most famous Khasi dish. Doh-Khlieh (a spicy pork salad) and various types of fermented soybeans (Tungrymbai) are traditional favorites.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Highland Freedom: History",
                icon: History,
                content: "The Khasi, Jaintia, and Garo hills were independent tribal regions for centuries until they were gradually integrated by the British. The state was created in 1972 from the hill districts of Assam. Its history is marked by a strong sense of community governance and successful resistance to external colonial pressures.",
                image: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "mizoram": {
        id: "mizoram",
        name: "Mizoram",
        description: "Mizoram, the 'Land of the Hill People', is a lush, vibrant state tucked away in the southern tip of Northeast India. Known for its steep hills, high literacy, and a deeply musical and community-oriented society, it is a region where the rhythm of the bamboo dance and the harmony of gospel choirs echo through misty valleys.",
        capital: "Aizawl",
        language: "Mizo, English",
        population: "1 Million+",
        heroImage: "https://images.unsplash.com/photo-1598449334855-6366050b923a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Aizawl", "Lunglei", "Saiha", "Champhai"],
        districts: ["Aizawl", "Lunglei", "Champhai", "Serchhip", "Mamit", "Lawngtlai", "Siaha", "Kolasib", "Hnahthial", "Khawzawl", "Saitual"],
        sections: [
            {
                id: "tourism",
                title: "Clifftop Capitals & Blue Mountains: Tourism",
                icon: Camera,
                content: "Aizawl, perched on high ridges, offers panoramic views of the Mizoram hills. Phawngpui (the Blue Mountain) is the highest peak and a sacred site for the Mizos. Vantawng Falls is the highest waterfall in the state. The Indo-Myanmar border town of Champhai offers stunning vineyard-covered landscapes.",
                image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Cheraw & Community: Culture",
                icon: Music,
                content: "The Cheraw (Bamboo Dance) is the most famous folk dance of Mizoram, requiring incredible rhythm and agility. Mizo society is deeply egalitarian and community-focused, embodied in the principle of 'Tlawmngaihna' (selfless service). The state has one of the highest literacy rates in India.",
                image: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Subtle Flavors: Mizo Cuisine",
                icon: Utensils,
                content: "Mizo cuisine is simple and healthy, using less oil and many locally grown vegetables. 'Bai' (a mixed vegetable stew) is a household staple. Smoked meats and bamboo shoot preparations are common. The local food is known for being light on spices but rich in natural flavors.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Hill Tribes & Statehood: History",
                icon: History,
                content: "The ancestors of the Mizos migrated to their present hills in the 18th century. After decades of conflict and a significant peace accord in 1986, Mizoram became a full state in 1987. It is today celebrated as one of India's most peaceful and socially progressive states.",
                image: "https://images.unsplash.com/photo-1598449334855-6366050b923a?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "nagaland": {
        id: "nagaland",
        name: "Nagaland",
        description: "Nagaland, the 'Land of Festivals', is a region of rugged mountains and independent warrior tribes. Home to 16 major tribes, each with its unique dialect and colorful attire, it is a state where the spirit of bravery, rich oral traditions, and traditional Naga kitchens create an unforgettable cultural experience.",
        capital: "Kohima",
        language: "Angami, Ao, Sema, English",
        population: "2 Million+",
        heroImage: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Dimapur", "Kohima", "Mokokchung", "Tuensang"],
        districts: ["Kohima", "Dimapur", "Mokokchung", "Mon", "Tuensang", "Phek", "Zunheboto", "Wokha", "Kiphire", "Longleng", "Peren", "Noklak", "Chümoukedima", "Niuland", "Tseminyü", "Shamator"],
        sections: [
            {
                id: "tourism",
                title: "Warrior Villages & Hornbill Peaks: Tourism",
                icon: Camera,
                content: "The Hornbill Festival, held every December at Kisama Heritage Village, is a grand display of all Naga tribal cultures. Kohima, the hilltop capital, is famous for its WWII cemetery. Khonoma, Indias first green village, showcases a model of community-led conservation. Dzükou Valley offers stunning Himalayan vistas.",
                image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Tribal Traditions & Textiles: Culture",
                icon: Music,
                content: "Naga culture is defined by its strong tribal identity and oral history. The traditional Naga shawls, with their unique patterns for different tribes and social statuses, are world-renowned. Folk songs and dances are an essential part of the social fabric, often narrating tales of valor and harvest.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Spices & Smoked Meats: Naga Cuisine",
                icon: Utensils,
                content: "Naga food is famous for its bold and spicy profile, especially the legendary King Chili (Bhut Jolokia). Smoked pork with bamboo shoot and axone (fermented soybean) are iconic dishes. The traditional Naga kitchen is the heart of the home, where food is often slow-cooked over wood fires.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Hill Autonomy: History",
                icon: History,
                content: "The history of Nagaland is one of resilience and a strong desire for self-governance. The various Naga tribes remained mostly independent until the British colonial period. After years of negotiation and the Naga Peace Accord, it became the 16th state of the Indian Union in 1963.",
                image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "odisha": {
        id: "odisha",
        name: "Odisha",
        description: "Odisha, the 'Soul of India', is a land where ancient stone carvings breathe life and the waves of the Bay of Bengal carry tales of ancient maritime glory. From the majestic Sun Temple of Konark to the spiritual fervor of the Jagannath Rath Yatra, it is a state that blends profound mysticism with incredible natural beauty.",
        capital: "Bhubaneswar",
        language: "Odia",
        population: "42 Million+",
        heroImage: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Bhubaneswar", "Cuttack", "Rourkela", "Puri", "Sambalpur", "Berhampur"],
        districts: ["Khordha", "Cuttack", "Puri", "Sambalpur", "Balasore", "Koraput", "Angul", "Bargarh", "Bhadrak", "Bolangir", "Boudh", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal"],
        sections: [
            {
                id: "tourism",
                title: "Golden Triangle & Pristine Lakes: Tourism",
                icon: Camera,
                content: "Puri is home to the Jagannath Temple and one of the four holy Dhams. The Sun Temple at Konark, a UNESCO world heritage site, is a masterpiece of stone architecture. Chilika Lake is Asia's largest brackish water lagoon and home to Irrawaddy dolphins. Bhubaneswar, the 'City of Temples', has hundreds of ancient stone structures.",
                image: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Odissi & Rath Yatra: Culture",
                icon: Music,
                content: "Odissi is one of Indias oldest classical dances, characterized by its lyrical grace and statuesque poses. The Rath Yatra in Puri is one of the world's most spectacular religious festivals. Pattachitra (scroll painting) and the silver filigree work of Cuttack reflect the state's deep artistic roots.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Sweet Delights: Odia Cuisine",
                icon: Utensils,
                content: "Odia cuisine is wholesome, relying on local vegetables and seafood. It is most famous for its sweets like Rasagola (which has a centuries-old link to Puri), Chhena Poda, and various types of Pithas. The 'Mahaprasad' of the Jagannath Temple is cooked in clay pots using traditional solar-lunar cycles.",
                image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Kalinga Empire: History",
                icon: History,
                content: "Anciently known as Kalinga, the region was the site of the epoch-defining Kalinga War that prompted Emperor Ashoka to embrace Buddhism and non-violence. Odisha also had a massive maritime empire (Sadhabas) that established ancient trade links with Southeast Asia, especially Bali, Sumatra, and Java.",
                image: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "sikkim": {
        id: "sikkim",
        name: "Sikkim",
        description: "Sikkim, the 'Stairway to Sky', is a pristine Himalayan paradise and Indias first fully organic state. Tucked between Nepal, Bhutan, and China, it is dominated by the majestic Mt. Kanchenjunga. A land of vibrant monasteries, alpine meadows, and a deeply peaceful society, Sikkim is a sanctuary for the spirit and the environment.",
        capital: "Gangtok",
        language: "Nepali, Sikkimese, Lepcha",
        population: "0.6 Million+",
        heroImage: "https://images.unsplash.com/photo-1514222139-b576bb553ed7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Gangtok", "Namchi", "Pelling", "Lachen"],
        districts: ["North Sikkim", "South Sikkim", "East Sikkim", "West Sikkim", "Pakyong", "Soreng"],
        sections: [
            {
                id: "tourism",
                title: "Snowy Summits & Sacred Lakes: Tourism",
                icon: Camera,
                content: "The Tsomgo Lake and Nathu La Pass offer high-altitude thrill and stunning vistas. Gangtok, the vibrant capital, is known for its cleanliness and MG Road. Pelling provides the closest views of Mt. Kanchenjunga. Rumtek Monastery is a major seat of Tibetan Buddhism in India.",
                image: "https://images.unsplash.com/photo-1588096344316-f70234699e8b?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Monastic Harmony: Culture",
                icon: Music,
                content: "Sikkimese culture is a unique blend of Lepcha, Bhutia, and Nepali traditions. The state has hundreds of monasteries where traditional Thangka painting and wood carving are practiced. Saga Dawa and Pang Lhabsol are major festivals celebrating spiritual heritage and the guardian peaks of the Himalayas.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Alpine Organics: Cuisine",
                icon: Utensils,
                content: "Sikkim's cuisine is hearty and nutritious, making extensive use of locally grown organic produce. Momos and Thukpa are staple favorites. Fermented foods like Gundruk and Sinki are traditional. The state is also famous for its organic ginger, cardamom, and world-class tea from Temi.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "The Chogyal Kingdom: History",
                icon: History,
                content: "Sikkim was an independent hereditary monarchy (the Chogyal dynasty) for over 300 years. It became a protectorate of India and eventually integrated into the Indian Union in 1975 following a referendum. It has since emerged as a global leader in organic farming and ecotourism.",
                image: "https://images.unsplash.com/photo-1514222139-b576bb553ed7?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "telangana": {
        id: "telangana",
        name: "Telangana",
        description: "Telangana, Indias youngest state, is a land where ancient stone temples meet cutting-edge global technology. From the historic Charminar in Hyderabad to the massive tech campuses of Hitec City, it is a region that celebrates its unique Deccani identity and a vibrant culture of innovation and tradition.",
        capital: "Hyderabad",
        language: "Telugu, Urdu",
        population: "38 Million+",
        heroImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam"],
        districts: [
            "Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", 
            "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", 
            "Karimnagar", "Khammam", "Kumuram Bheem Asifabad", "Mahabubabad", 
            "Mahabubnagar", "Mancherial", "Medak", "Medchal–Malkajgiri", "Mulugu", 
            "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", 
            "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy", 
            "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", 
            "Yadadri Bhuvanagiri"
        ],
        sections: [
            {
                id: "tourism",
                title: "Nizami Grandeur & Ancient Forts: Tourism",
                icon: Camera,
                content: "The iconic Charminar and the massive Golconda Fort define Hyderabads skyline. Ramappa Temple, a UNESCO world heritage site, showcases the brilliance of Kakatiya architecture. The Thousand Pillar Temple in Warangal and the unique Salar Jung Museum are essential visits.",
                image: "https://images.unsplash.com/photo-1594991585257-8ae38f420717?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Ganga-Jamuni Tehzeeb: Culture",
                icon: Music,
                content: "Telangana is known for its unique blend of Hindu and Islamic cultures, known as the 'Ganga-Jamuni Tehzeeb'. The Bonalu and Bathukamma festivals are vibrant vibrant celebrations of nature and heritage. The state is a hub for literature, classical music, and the world-famous Hyderabadi pearls and Bidri work.",
                image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Zesty & Royal: Cuisine",
                icon: Utensils,
                content: "Hyderabadi Biryani is a global icon of Indian cuisine. Telangana food is also known for its spicy and tangy flavors using tamarind and sesame. Famous local dishes include Jonna Rotte, Golichina Mamsam (spicy mutton fry), and the unique Irani Chai served in the old city cafes.",
                image: "https://images.unsplash.com/photo-1589302168068-964ed96a9d1d?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Kings of the Deccan: History",
                icon: History,
                content: "From the powerful Kakatiya dynasty of Warangal to the legendary Qutb Shahi kings and the immensely wealthy Nizams of Hyderabad, Telangana's history is one of imperial splendor and cultural synthesis. It achieved its long-cherished dream of statehood in 2014.",
                image: "https://images.unsplash.com/photo-1604537466158-719b1972edd8?auto=format&fit=crop&w=800&q=80"
            },
        ]
    },
    "tripura": {
        id: "tripura",
        name: "Tripura",
        description: "Tripura, the 'Land of the Three Cities', is a green sanctuary in the Northeast defined by its royal history, intricate handlooms, and ancient rock-cut carvings. A region where the regal legacy of the Manikya kings meets a lush landscape of forests and hills, it is a state of deep cultural synthesis and natural charm.",
        capital: "Agartala",
        language: "Kokborok, Bengali",
        population: "4 Million+",
        heroImage: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Agartala", "Udaipur", "Dharmanagar", "Kailasahar"],
        districts: ["Agartala / West Tripura", "Sepahijala", "Gomati", "South Tripura", "Dhalai", "Unakoti", "North Tripura", "Khowai"],
        sections: [
            {
                id: "tourism",
                title: "Royal Palaces & Rock Carvings: Tourism",
                icon: Camera,
                content: "The Ujjayanta Palace in Agartala is a majestic white monument of royal heritage. Neermahal, Indias only water palace, sits beautifully in the middle of Rudrasagar Lake. Unakoti offers breathtaking rock-cut sculptures and reliefs from the 7th century. The Tripura Sundari Temple in Udaipur is one of the 51 Shakti Peethas.",
                image: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Garia Puja & Handlooms: Culture",
                icon: Music,
                content: "The culture of Tripura is a blend of various tribal groups and Bengali influences. Garia Puja and Ker Puja are significant traditional festivals. The state is famous for its bamboo and cane crafts and the exquisite 'Risa' handloom work, which is being promoted globally as a symbol of Naga elegance.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Northeastern Flavors: Cuisine",
                icon: Utensils,
                content: "Tripuri cuisine is healthy and centered around rice, fresh vegetables, and fish. 'Mui Borok' is a traditional meal featuring Berma (fermented fish). Bamboo shoots and various types of forest herbs are used extensively. The local food is known for its natural flavors and minimal use of oil.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Kingdom of Manikya: History",
                icon: History,
                content: "Tripura was an independent kingdom ruled by the Manikya dynasty for over 500 years. It was one of the few princely states that remained independent throughout much of British rule. It merged with the Indian Union in 1949 and achieved full statehood in 1972.",
                image: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "uttarakhand": {
        id: "uttarakhand",
        name: "Uttarakhand",
        description: "Uttarakhand, the 'Land of the Gods' (Devbhoomi), is the spiritual soul of the Himalayas. Home to the sacred Char Dham, the birthplace of the Ganga and Yamuna, and the yoga capital of the world, it is a land where the divine presence is felt in every mist-covered peak and crystal river.",
        capital: "Dehradun",
        language: "Hindi, Garhwali, Kumaoni",
        population: "10 Million+",
        heroImage: "https://images.unsplash.com/photo-1514222139-b576bb553ed7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Dehradun", "Haridwar", "Rishikesh", "Nainital", "Haldwani", "Mussoorie"],
        districts: ["Dehradun", "Haridwar", "Nainital", "Almora", "Pauri Garhwal", "Champawat", "Bageshwar", "Chamoli", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
        sections: [
            {
                id: "tourism",
                title: "Yoga Peaks & Holy Rivers: Tourism",
                icon: Camera,
                content: "Haridwar and Rishikesh are global hubs of spirituality and yoga. The Char Dham Yatra (Yamunotri, Gangotri, Kedarnath, and Badrinath) is the ultimate spiritual journey for many. Corbett National Park is Indias oldest national park. Hill stations like Nainital and Mussoorie offer timeless colonial charm.",
                image: "https://images.unsplash.com/photo-1588096344316-f70234699e8b?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Devbhoomi Traditions: Culture",
                icon: Music,
                content: "The culture of Uttarakhand is deeply rooted in the Himalayas. The annual Kumbh Mela in Haridwar is a world-renowned gathering. Folk forms like Jhora and Chhopati are essential parts of community life. Aipan, the ritualistic folk art of Kumaon, is used to decorate homes and sacred spaces.",
                image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Nutritious Mountain Fare: Cuisine",
                icon: Utensils,
                content: "Pahari cuisine is known for its simplicity and the use of local pulses like Gahat (horse gram) and Mandua (finger millet). 'Kafuli' and 'Bhaan' are traditional favorites. Singauri and Bal Mithai (fudgy chocolate with sugar pearls) are unique and beloved sweets of the region.",
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Garhwal & Kumaon Legacy: History",
                icon: History,
                content: "The region has a history of independent hill kingdoms, primarily the Garhwal and Kumaon kingdoms. It was significantly influenced by the Gurkhas and later the British. Uttarakhand was formed as a separate state from Uttar Pradesh in 2000 to better preserve its unique Himalayan identity and environment.",
                image: "https://images.unsplash.com/photo-1626777553732-48963bb7999a?auto=format&fit=crop&w=800&q=80"
            },
        ]
    },
    "uttar-pradesh": {
        id: "uttar-pradesh",
        name: "Uttar Pradesh",
        description: "Uttar Pradesh is the spiritual and cultural heartland of India. It is a land where history, mythology, and modern aspiration converge. From the world-renowned Taj Mahal in Agra to the oldest living city of Varanasi, UP is a repository of India's collective soul. It is the birthplace of empires, the seat of the Hindi language, and a vibrant confluence of various traditions.",
        capital: "Lucknow",
        language: "Hindi, Urdu, Braj, Awadhi",
        population: "200 Million+",
        heroImage: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Lucknow", "Agra", "Varanasi", "Prayagraj", "Kanpur", "Ayodhya", "Mathura"],
        districts: ["Lucknow", "Agra", "Varanasi", "Prayagraj", "Kanpur Nagar", "Ayodhya", "Mathura", "Meerut", "Ghaziabad", "Bareilly", "Aligarh", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Basti", "Bijnor", "Budaun"],
        sections: [
            {
                id: "tourism",
                title: "Monuments of Love & Faith: Tourism",
                icon: Camera,
                content: "UP is home to three UNESCO World Heritage sites: the Taj Mahal, Agra Fort, and Fatehpur Sikri. Varanasi, one of the world's oldest cities, offers the divine Ganga Aarti. Prayagraj hosts the Kumbh Mela, the largest gathering on earth. Ayodhya and Mathura are sacred as the birthplaces of Rama and Krishna.",
                image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "The Heartland's Soul: Culture",
                icon: Music,
                content: "The culture of UP is an exquisite blend of Persian and Indigenous traditions. Kathak, one of the eight classical dances, originated here. The Braj region is famous for Raslila, while the heritage of poetry (Shayari) and classical music thrives in the gharanas of Lucknow and Varanasi.",
                image: "https://images.unsplash.com/photo-1561059488-916d69792237?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Royal Awadhi & Street Zest: Cuisine",
                icon: Utensils,
                content: "UP's cuisine is legendary, especially the Awadhi style from Lucknow featuring Galouti Kebabs and Dum Biryani. Benarasi street food like Tamatar Chaat and Malaiyo is unique. The Petha from Agra and Thaggu ke Laddu from Kanpur are famous sweet treats across North India.",
                image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Saga of Empires & Sages: History",
                icon: History,
                content: "Historically, UP was part of powerful Mahajanapadas and empires like the Mauryas, Guptas, and Kushans. It was the center of the Mughal Empire during the eras of Akbar and Shah Jahan. It also played a pivotal role in India's independence struggle, with the 1857 uprising starting in Meerut.",
                image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80"
            },
        ]
    },
    "west-bengal": {
        id: "west-bengal",
        name: "West Bengal",
        description: "West Bengal is a melting pot of culture, art, and intellectual vigor. From the mist-covered tea gardens of Darjeeling to the tidal mangroves of Sundarbans, it is a land of vivid contrasts. Kolkata, the 'City of Joy', remains the cultural capital of India, fostering Nobel laureates, poets, and world-class cinema.",
        capital: "Kolkata",
        language: "Bengali",
        population: "91 Million+",
        heroImage: "https://images.unsplash.com/photo-1558434088-93666f7f3695?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Kolkata", "Siliguri", "Durgapur", "Asansol", "Darjeeling", "Haldia"],
        districts: ["Kolkata", "Howrah", "North 24 Parganas", "South 24 Parganas", "Darjeeling", "Jalpaiguri", "Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Hooghly", "Jhargram", "Kalimpong", "Malda", "Murshidabad", "Nadia", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman"],
        sections: [
            {
                id: "tourism",
                title: "Colonial Charm & Wild Delta: Tourism",
                icon: Camera,
                content: "Kolkata's Victoria Memorial and Howrah Bridge are iconic sights. Darjeeling offers world-class tea estates and views of Mt. Kanchenjunga. The Sundarbans, the largest mangrove forest, is home to the Royal Bengal Tiger. The terracotta temples of Bishnupur are a hidden architectural gem.",
                image: "https://images.unsplash.com/photo-1558431139-444983083654?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Artistic Renaissance: Culture",
                icon: Music,
                content: "Bengali culture is defined by its love for music, literature, and cinema. Durga Puja is a grand, artistic street festival. Baul music, Rabindra Sangeet, and the films of Satyajit Ray have gained global acclaim. The state has a deep-rooted tradition of debating (Adda) and intellectual discourse.",
                image: "https://images.unsplash.com/photo-1620054236166-70e06004653e?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Cuisine: Rice, Fish & Sweets",
                icon: Utensils,
                content: "Bengali cuisine centers around 'Maachh-Bhaat' (Fish and Rice). Iconic dishes include Ilish Macher Jhol, Kosha Mangsho, and Shukto. The state is most famous for its sweets like Rosogolla, Sandesh, and Misti Doi, which are exported worldwide.",
                image: "https://images.unsplash.com/photo-1594179047519-f347310d3322?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "British Raj & Renaissance: History",
                icon: History,
                content: "Bengal was the first foothold of the British East India Company after the Battle of Plassey in 1757. It became the center of the Indian Renaissance in the 19th and early 20th centuries, leading the way in social reform and the national independence movement.",
                image: "https://images.unsplash.com/photo-1558434088-93666f7f3695?auto=format&fit=crop&w=800&q=80"
            },
        ]
    },
    "punjab": {
        id: "punjab",
        name: "Punjab",
        description: "Punjab, the 'Land of Five Rivers', is the smiling face of India. It is a region defined by its vibrant energy, bravery, and immense agricultural wealth. From the spiritual serenity of the Golden Temple to the high-spirited Bhangra beats, Punjab offers a warm and robust hospitality that is legendary.",
        capital: "Chandigarh",
        language: "Punjabi",
        population: "30 Million+",
        heroImage: "https://images.unsplash.com/photo-1514222139-b576bb553ed7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Mohali"],
        districts: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Bathinda", "Firozpur", "Faridkot", "Fazilka", "Gurdaspur", "Hoshiarpur", "Kapurthala", "Mansa", "Moga", "Muktsar", "Pathankot", "Rupnagar", "Sangrur", "S.A.S. Nagar (Mohali)", "S.B.S. Nagar (Nawanshahr)", "Tarn Taran"],
        sections: [
            {
                id: "tourism",
                title: "Spiritual Gold & Border Retreats: Tourism",
                icon: Camera,
                content: "The Golden Temple (Harmandir Sahib) in Amritsar is one of the world's most serene spiritual sites. The Wagah Border ceremony is a show of patriotic fervor. The Rock Garden in Chandigarh and the historic Qila Mubarak in Patiala are also major tourist magnets.",
                image: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Vibrancy & Valor: Culture",
                icon: Music,
                content: "Punjabi culture is synonymous with joy and resilience. Bhangra and Gidda are high-energy folk dances. Baisakhi, the harvest festival, is celebrated with great pomp. The tradition of 'Langar' (community kitchen) reflects the core value of selfless service.",
                image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "The Hearty Kitchen: Cuisine",
                icon: Utensils,
                content: "Punjabi food is rich, buttery, and incredibly popular. Makki di Roti with Sarson da Saag is a winter staple. Tandoori Chicken, Butter Chicken, and various types of Paranthas served with white butter and Lassi are world-famous staples of North Indian food.",
                image: "https://images.unsplash.com/photo-1606491956689-2ea8617f097a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Sikh Empire & Partition: History",
                icon: History,
                content: "Punjab has a rich history of being the gateway to India. It saw the rise of the powerful Sikh Empire under Maharaja Ranjit Singh. The region was deeply impacted by the Partition of India in 1947, but has since emerged as the 'Granary of India' through the Green Revolution.",
                image: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=800&q=80"
            },
        ]
    },
    "gujarat": {
        id: "gujarat",
        name: "Gujarat",
        description: "Gujarat, the 'Jewel of West India', is a land of entrepreneurs, ancient civilizations, and diverse landscapes. Home to the white salt desert of Kutch and the only home of the Asiatic Lion in Gir, it is a state that blends vibrant culture with industrial progress.",
        capital: "Gandhinagar",
        language: "Gujarati",
        population: "63 Million+",
        heroImage: "https://images.unsplash.com/photo-1591129841117-3adfd313e34f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
        districts: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Botad", "Chhota Udepur", "Dahod", "Dang", "Devbhumi Dwarka", "Gandhinagar", "Gir Somnath", "Kheda"],
        sections: [
            {
                id: "tourism",
                title: "Salt & Sanctuary: Tourism",
                icon: Camera,
                content: "The Rann of Kutch white desert during its moonlight festival is surreal. Gir National Park, Dwarkadhish Temple, and the Sabarmati Ashram in Ahmedabad are essential visits. The Statue of Unity, the world's tallest statue, is a modern icon.",
                image: "https://images.unsplash.com/photo-1599661046289-e318878417cc?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Garba & Geometrics: Culture",
                icon: Music,
                content: "Navratri is celebrated with the rhythmic Garba and Dandiya dances. The state is famous for its textiles, including Patola and Bandhani. The International Kite Festival (Uttarayan) turns the sky into a colorful canvas.",
                image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Sweet & Savory: Cuisine",
                icon: Utensils,
                content: "Gujarati cuisine is primarily vegetarian, known for its balanced use of salt, sugar, and chili. Look for the 'Gujarati Thali' featuring Dhokla, Thepla, and Undhiyu. The Jalebi-Fafda breakfast is a statewide morning ritual.",
                image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Ancient Ports & Freedom: History",
                icon: History,
                content: "Home to the Indus Valley site of Lothal, one of the world's earliest ports. Gujarat played a pivotal role in India's freedom struggle, being the birthplace of Mahatma Gandhi and Sardar Vallabhbhai Patel.",
                image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "maharashtra": {
        id: "maharashtra",
        name: "Maharashtra",
        description: "Maharashtra is a powerhouse of history, industry, and natural beauty. From the Sahyadri mountains to the Konkan coast, it is a land of dramatic landscapes and vibrant spirit. It is the financial heart of India and home to the world-famous Bollywood film industry.",
        capital: "Mumbai",
        language: "Marathi",
        population: "112 Million+",
        heroImage: "https://images.unsplash.com/photo-1570160897040-3027cadead61?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Solapur"],
        districts: ["Mumbai City", "Mumbai Suburban", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Kolhapur", "Ahmednagar", "Akola", "Amravati", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon"],
        sections: [
            {
                id: "tourism",
                title: "Caves & Coastlines: Tourism",
                icon: Camera,
                content: "Experience the UNESCO World Heritage Ajanta and Ellora caves, showcasing ancient rock-cut architecture. Gateway of India in Mumbai, the hill stations of Lonavala and Mahabaleshwar, and the pristine beaches of Ganpatipule are major highlights.",
                image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Spiritual Fervor: Culture",
                icon: Music,
                content: "Ganesh Chaturthi is the largest festival here, celebrated with unmatched energy. Lavani folk dance and Powada music are traditional art forms. The state has a deep-rooted saint-poet tradition, including figures like Tukaram and Jnaneshwar.",
                image: "https://images.unsplash.com/photo-1626021295325-2f5b871c5ea7?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Diverse & Hearty: Cuisine",
                icon: Utensils,
                content: "From the spicy street food like Vada Pav and Misal Pav to the coastal Malvani seafood, the flavors are bold. Puran Poli is a beloved sweet dish. The state's cuisine varies from the mild tastes of Vidarbha to the fiery Kolhapuri curries.",
                image: "https://images.unsplash.com/photo-1621259182978-f09e5e249333?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "The Maratha Empire: History",
                icon: History,
                content: "The history of Maharashtra is intrinsically linked to Chhatrapati Shivaji Maharaj and the rise of the Maratha Empire. The state is dotted with massive hill and sea forts that stand as a testament to Maratha bravery and strategic brilliance.",
                image: "https://images.unsplash.com/photo-1604537466158-719b1972edd8?auto=format&fit=crop&w=800&q=80"
            },
        ]
    },
    "tamil-nadu": {
        id: "tamil-nadu",
        name: "Tamil Nadu",
        description: "Tamil Nadu, the 'Land of Tamils', is one of the oldest living civilizations on Earth. It is a region where ancient Dravidian culture, majestic granite temples, and classical arts thrive in harmony with modern industry. From the bustling streets of Chennai to the spiritual vibes of Madurai, Tamil Nadu is a sanctuary of tradition and intellectual depth.",
        capital: "Chennai",
        language: "Tamil",
        population: "72 Million+",
        heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Kanyakumari"],
        districts: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Vellore", "Ariyalur", "Chengalpattu", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kancheepuram", "Kanyakumari", "Karur", "Krishnagiri", "Mayiladuthurai", "Nagapattinam", "Namakkal"],
        sections: [
            {
                id: "tourism",
                title: "Temples & Coastlines: Tourism",
                icon: Camera,
                content: "Tamil Nadu is famous for its towering Gopurams. UNESCO sites like the Great Living Chola Temples (Thanjavur, Gangaikonda Cholapuram, and Darasuram) and the Shore Temple at Mahabalipuram are architectural peaks. Kanyakumari, the southernmost tip where three seas meet, and the Nilgiris hills (Ooty and Kodaikanal) offer stunning natural beauty.",
                image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Classical Mastery: Culture",
                icon: Music,
                content: "The state is the birthplace of Bharatanatyam, one of India's oldest classical dances, and Carnatic music. Pongal, the harvest festival, is celebrated with grand rituals and Jallikattu. Tamil literature, dating back to the Sangam period, is a cornerstone of Indian intellectual heritage.",
                image: "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Aromatic Spice & Grains: Cuisine",
                icon: Utensils,
                content: "Tamil cuisine is world-famous for its Idlis, Dosas, and Sambhar. Chettinad cuisine offers fiery and aromatic non-vegetarian dishes. Filter Coffee is a must-try ritual here. The state's food is deeply rooted in Ayurvedic principles and seasonal availability.",
                image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Dynasties of the South: History",
                icon: History,
                content: "Tamil history is dominated by the 'Three Crowned Kings'—Cholas, Cheras, and Pandyas. The Chola Empire, in particular, was a naval superpower that spread Indian culture to Southeast Asia. The region remained a bastion of Indian culture even during medieval invasions elsewhere.",
                image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "andhra-pradesh": {
        id: "andhra-pradesh",
        name: "Andhra Pradesh",
        description: "Andhra Pradesh, the 'Rice Bowl of India', is a land of stunning natural beauty and spiritual significance. From the aromatic spice of Guntur to the spiritual summit of Tirumala, it is a region that blends ancient Buddhist heritage with a vibrant modern economy and the rich legacy of the Telugu people.",
        capital: "Amaravati",
        language: "Telugu",
        population: "53 Million+",
        heroImage: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati"],
        districts: ["Alluri Sitharama Raju", "Anakapalli", "Annamayya", "Ananthapuramu", "Bapatla", "Chittoor", "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur", "Kakinada", "Krishna", "Kurnool", "Nandyal", "NTR", "Palnadu", "Parvathipuram Manyam", "Polavaram", "Prakasam", "Srikakulam", "Sri Potti Sriramulu Nellore", "Tirupati", "Visakhapatnam", "Vizianagaram", "YSR Kadapa"],
        sections: [
            {
                id: "tourism",
                title: "Spiritual Peaks & Pristine Coasts: Tourism",
                icon: Camera,
                content: "The Tirumala Venkateswara Temple is one of the world's most visited religious sites. Visakhapatnam (Vizag) offers beautiful beaches and the INS Kursura Submarine Museum. The Borra Caves and the Araku Valley are stunning natural retreats in the Eastern Ghats. The Buddhist site of Amaravati is a testament to ancient heritage.",
                image: "https://images.unsplash.com/photo-1589394815804-964ed96a9d1d?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Kuchipudi & Folklore: Culture",
                icon: Music,
                content: "Andhra Pradesh is the birthplace of Kuchipudi, one of India's major classical dances. The region has a rich tradition of folk arts and crafts, including Kondapalli toys and Kalamkari textiles. Telugu literature and cinema (Tollywood) play a central role in the cultural life of the people.",
                image: "https://images.unsplash.com/photo-1626021295325-2f5b871c5ea7?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Tantalizing Heat: Andhra Cuisine",
                icon: Utensils,
                content: "Andhra food is known for its bold flavors and generous use of red chili. The Hyderabadi Biryani traces its roots to the region's Nizami influence. Famous dishes include Pulihora (Tamarind Rice), Gongura Pachadi, and various types of spicy pickles (Avakaya). The seafood of Vizag is also legendary.",
                image: "https://images.unsplash.com/photo-1589302168068-964ed96a9d1d?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Dynasties of the Deccan: History",
                icon: History,
                content: "From the ancient Satavahana Empire to the mighty Kakatiyas, Andhra Pradesh's history is marked by powerful kingdoms. It was a major center for the spread of Buddhism in South India. Later, it saw the influence of the Vijayanagara Empire and the Nizams of Hyderabad before becoming the first state in India formed on a linguistic basis in 1956.",
                image: "https://images.unsplash.com/photo-1604537466158-719b1972edd8?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "arunachal-pradesh": {
        id: "arunachal-pradesh",
        name: "Arunachal Pradesh",
        description: "Arunachal Pradesh, the 'Land of the Dawn-Lit Mountains', is Indias easternmost frontier and a sanctuary of untouched natural beauty. A region of towering Himalayan peaks, lush forests, and diverse tribal cultures, it is a place where nature is revered and ancient traditions are preserved with pride.",
        capital: "Itanagar",
        language: "Nyishi, Adi, Monpa, Mishmi, Hindi, English",
        population: "1.5 Million+",
        heroImage: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Itanagar", "Tawang", "Pasighat", "Ziro", "Roing"],
        districts: ["Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Kurung Kumey", "Lohit", "Lower Dibang Valley", "Lower Subansiri", "Namsai", "Papum Pare", "Shi Yomi", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"],
        sections: [
            {
                id: "tourism",
                title: "Himalayan Mystique: Tourism",
                icon: Camera,
                content: "The Tawang Monastery, the largest in India, is a breathtaking spiritual site. Ziro Valley, a UNESCO World Heritage site candidate, is known for its beautiful pine hills and rice fields. Namdapha National Park offers incredible biodiversity. Sela Pass provides stunning high-altitude vistas.",
                image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Tribal Mosaic: Culture",
                icon: Music,
                content: "Arunachal is home to 26 major tribes and over 100 sub-tribes, each with its unique festivals, dances, and weaving traditions. The Losar festival of the Monpas and the Nyokum of the Nyishis are vibrant celebrations. The state is a model of cultural preservation and environmental harmony.",
                image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Natural Flavors: Cuisine",
                icon: Utensils,
                content: "The local cuisine is healthy and centered around bamboo shoots, smoked meats, and a variety of wild herbs. Thukpa and Momos reflect the Tibetan influence in some regions. Apong (rice beer) is a traditional ritual beverage essential for community gatherings.",
                image: "https://images.unsplash.com/photo-1544994474-42b992f036bd?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Hidden Frontier: History",
                icon: History,
                content: "Arunachal has a history intertwined with ancient Himalayan kingdoms and various independent tribes. It became a union territory in 1972 and a full state in 1987. Its strategic location and cultural proximity to Tibet have shaped its unique history and importance in modern India.",
                image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "assam": {
        id: "assam",
        name: "Assam",
        description: "Assam, the 'gateway to Northeast India', is a land of rolling tea gardens, the mighty Brahmaputra river, and the rare one-horned rhinoceros. It is a region where diverse ethnic identities, ancient Ahom monuments, and classical arts create a unique and vibrant social tapestry.",
        capital: "Dispur",
        language: "Assamese, Bodo, Bengali",
        population: "31 Million+",
        heroImage: "https://images.unsplash.com/photo-1598449334855-6366050b923a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Tezpur"],
        districts: ["Baksa", "Barpeta", "Bongaigaon", "Cachar", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Jorhat", "Kamrup Metro", "Kamrup Rural", "Karimganj", "Karbi Anglong", "Kokrajhar", "Lakhimpur", "Morigaon"],
        sections: [
            {
                id: "tourism",
                title: "Tea Estates & Wildlife: Tourism",
                icon: Camera,
                content: "Kaziranga National Park is a UNESCO site and home to the world's largest population of one-horned rhinos. Majuli, the world's largest river island, is a hub of Neo-Vaishnavite culture. The tea estates of Upper Assam offer a unique colonial heritage experience. Kamakhya Temple in Guwahati is a major spiritual center.",
                image: "https://images.unsplash.com/photo-1571591932014-998ca0f9b09a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Bihu & Sattriya: Culture",
                icon: Music,
                content: "The Bihu festival is the soul of Assam, celebrated with rhythmic folk dances and songs. Sattriya is a major classical dance form originated in the Satras (monasteries). Assam silk (Muga and Eri) is world-famous for its natural golden sheen and durability.",
                image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Flavors of the River: Cuisine",
                icon: Utensils,
                content: "Assamese cuisine is subtle and focuses on rice, fish curries (Masor Tenga), and unique flavorings like bamboo shoot and alkaline 'Khar'. Pithas (rice cakes) are essential festive treats. Assam tea is a global icon and a staple part of every household.",
                image: "https://images.unsplash.com/photo-1598449334855-6366050b923a?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "The Ahom Kingdom: History",
                icon: History,
                content: "Assam was ruled by the Ahom dynasty for nearly 600 years, successfully resisting Mughal expansions. The Ahoms left behind impressive brick monuments like the Rang Ghar and Talatal Ghar. The state has a deep history of being a vital link on ancient trade routes between India and Southeast Asia.",
                image: "https://images.unsplash.com/photo-1598449334855-6366050b923a?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "bihar": {
        id: "bihar",
        name: "Bihar",
        description: "Bihar, the 'Land of Wisdom', is where Indias ancient history breathing its soul. It is the cradle of two major world religions, Buddhism and Jainism, and was once the center of Indias most powerful empires and largest educational institutions in the world. Today, it remains a region of deep cultural roots and rural charm.",
        capital: "Patna",
        language: "Hindi, Bhojpuri, Maithili, Magahi",
        population: "128 Million+",
        heroImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga", "Nalanda"],
        districts: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhojpur", "Buxar", "East Champaran", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria"],
        sections: [
            {
                id: "tourism",
                title: "Ancient Universities & Sacred Sites: Tourism",
                icon: Camera,
                content: "Bodh Gaya is the place where Siddhartha Gautama attained Enlightenment. The ruins of Nalanda University mark one of the worlds first residential universities. The Mahabodhi Temple is a UNESCO site. Rajgir and Vaishali are significant for both Buddhists and Jains.",
                image: "https://images.unsplash.com/photo-1563720360-6925501fb7a6?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Chhath & Madhubani Art: Culture",
                icon: Music,
                content: "Chhath Puja, dedicated to the Sun God, is the most revered festival in Bihar. Madhubani (Mithila) painting is a world-renowned folk art tradition characterized by its intricate geometric patterns. The state has a rich heritage of folk music and traditional theatre like Bideshiya.",
                image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Earthy Flavors: Bihari Cuisine",
                icon: Utensils,
                content: "Litti Chokha—roasted wheat balls served with mashed vegetables—is the signature dish. Other favorites include Sattu parathas, Khaja, and Anarsa. Bihari cuisine is known for its simplicity and the use of locally grown ingredients and wholesome preparations.",
                image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Gateway of Empires: History",
                icon: History,
                content: "Bihar was the heart of the Magadha Empire and the birthplace of the Maurya and Gupta dynasties. Ancient Pataliputra (Patna) was one of the largest cities in the world. It was also the starting point of the Champaran Satyagraha, Mahatma Gandhis first Satyagraha movement in India.",
                image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
            }
        ]
    },
    "goa": {
        id: "goa",
        name: "Goa",
        description: "Goa, the 'Pearl of the Orient', is a stunning blend of sun-kissed beaches, colonial architectural grandeur, and a laid-back 'Susegad' lifestyle. Formerly a Portuguese colony, it is a region where East meets West in a harmonious celebration of festivals, seafood, and natural beauty.",
        capital: "Panaji",
        language: "Konkani",
        population: "1.5 Million+",
        heroImage: "https://images.unsplash.com/photo-1512789170774-8eb48ac79fe2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        majorCities: ["Panaji", "Margaon", "Vasco da Gama", "Mapusa", "Calangute"],
        districts: ["North Goa", "South Goa"],
        sections: [
            {
                id: "tourism",
                title: "Azure Waters & White Churches: Tourism",
                icon: Camera,
                content: "Goa is world-famous for its pristine beaches like Anjuna, Palolem, and Calangute. The churches of Old Goa, including the Basilica of Bom Jesus, are UNESCO sites. Dudhsagar Falls is a spectacular natural spectacle in the Bhagwan Mahaveer Sanctuary.",
                image: "https://images.unsplash.com/photo-1512789170774-8eb48ac79fe2?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "culture",
                title: "Carnivals & Cultural Fusion: Culture",
                icon: Music,
                content: "The Goa Carnival is a vibrant display of Indo-Portuguese culture. Folk dances like Fugdi and Dekhni are deeply rooted in Goan traditions. The state is a major hub for art and music, hosting events like the Serendipity Arts Festival and IFFI.",
                image: "https://images.unsplash.com/photo-1605634283100-36eb8b16e45c?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "food",
                title: "Seafood & Spices: Goan Cuisine",
                icon: Utensils,
                content: "Goan food is a delightful fusion of Indian and Portuguese influences. Goan Fish Curry, Bebinca (multi-layered dessert), and Pork Vindaloo are iconic. The use of coconut, local spices, and kokum gives the cuisine its distinct and vibrant flavor profile.",
                image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "history",
                title: "Colonial Legacy: History",
                icon: History,
                content: "Goa was the capital of the Portuguese State of India for over 450 years, significantly longer than the British rule in India. It was liberated and integrated into India in 1961 after Operation Vijay. Its history is a unique story of maritime trade, religious synthesis, and colonial resistance.",
                image: "https://images.unsplash.com/photo-1512789170774-8eb48ac79fe2?auto=format&fit=crop&w=800&q=80"
            }
        ]
    }
};
