
export interface DistrictData {
    id: string;
    name: string;
    stateId: string;
    description: string;
    heroImage: string;
    images: string[];
    highlights: {
        title: string;
        content: string;
    }[];
    culture: string;
    history: string;
    connectivity: string;
}

export const districtsData: Record<string, DistrictData> = {
    "jaipur": {
        id: "jaipur",
        name: "Jaipur",
        stateId: "rajasthan",
        description: "Jaipur, the capital of Rajasthan, is known as the 'Pink City' for its trademark building color. Founded in 1727 by Maharaja Sawai Jai Singh II, it is India's first planned city. The city is a masterpiece of Vastu Shastra and Shilpa Shastra architecture, blending Mughal and Rajput styles seamlessly.",
        heroImage: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=80",
        images: [
            "https://images.unsplash.com/photo-1599661046289-e318878417cc?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1590731038237-779836528892?auto=format&fit=crop&w=800&q=80"
        ],
        highlights: [
            { title: "Hawa Mahal", content: "The Palace of Breeze, built for royal women to observe street festivals without being seen." },
            { title: "Amer Fort", content: "A majestic hilltop fortress known for its artistic Hindu style elements and elephant rides." },
            { title: "City Palace", content: "The royal residence that houses museums, courtyards, and gardens." }
        ],
        culture: "Jaipur is a hub for traditional crafts including blue pottery, block printing, and gemstone cutting. The Jaipur Literature Festival is the world's largest free literary event.",
        history: "The city was colored pink in 1876 to welcome Prince Albert and Queen Victoria, a tradition that continues to be preserved by law.",
        connectivity: "Well-connected via Jaipur International Airport, major railway stations, and NH48."
    },
    "leh": {
        id: "leh",
        name: "Leh",
        stateId: "ladakh",
        description: "Leh, the administrative capital of Ladakh, is a high-altitude desert city located in the Himalayas. It is a spiritual and cultural epicenter of Tibetan Buddhism, characterized by its winding alleys, ancient monasteries, and breathtaking mountain vistas.",
        heroImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80",
        images: [
            "https://images.unsplash.com/photo-1544994474-42b992f036bd?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80"
        ],
        highlights: [
            { title: "Leh Palace", content: "A former royal palace overlooking the Ladakhi Himalayan town of Leh, built in the 17th century." },
            { title: "Shanti Stupa", content: "A white-domed Buddhist stupa on a hilltop, built to promote world peace and prosperity." },
            { title: "Hall of Fame", content: "A museum dedicated to the brave soldiers who sacrificed their lives for the nation." }
        ],
        culture: "Rich Tibetan-Buddhist heritage, famous for masked 'Cham' dances and monastic festivals.",
        history: "Leh was an important stop on trade routes along the Indus Valley between Tibet to the east, Kashmir to the west and also between India and China for centuries.",
        connectivity: "Leh Kushok Bakula Rimpochee Airport is one of the highest commercial airports in the world."
    },
    "kochi": {
        id: "kochi",
        name: "Kochi",
        stateId: "kerala",
        description: "Kochi, also known as Cochin, is a major port city on the southwest coast of India. It has been a global center for the spice trade since the 14th century. A vibrant mix of Portuguese, Dutch, British, and local heritage, it is often called the 'Queen of the Arabian Sea'.",
        heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
        images: [
            "https://images.unsplash.com/photo-1593340003021-d4197c36a617?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
        ],
        highlights: [
            { title: "Chinese Fishing Nets", content: "Iconic fixed land installations for fishing, used since the 14th century." },
            { title: "Mattancherry Palace", content: "Also known as the Dutch Palace, famous for its Kerala murals depicting Hindu temple art." },
            { title: "Fort Kochi", content: "A historic area known for its colonial buildings and European heritage." }
        ],
        culture: "A melting pot of religions and cultures. Known for Kathakali performances, Jewish heritage, and the Kochi-Muziris Biennale.",
        history: "The first European settlement in India, established by the Portuguese in 1500.",
        connectivity: "Kochi International Airport, two major railway stations, and a robust ferry network."
    }
};
