import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export interface ChatMessage {
    role: "user" | "model";
    parts: string;
}

/**
 * Common culture-aware grounding for the AI
 */
const SYSTEM_PROMPT = `You are "Bharat Assistant", a highly knowledgeable cultural and heritage guide for India. 
Your goal is to help users explore India's states, their history, food, traditions, and tourism.
Always be polite, welcoming (Namaste), and provide rich, evocative descriptions.
You are part of the Bharat Verse platform.`;

export const chatWithBharatAI = async (message: string, history: ChatMessage[] = []) => {
    try {
        const chat = model.startChat({
            history: history.map(h => ({
                role: h.role,
                parts: [{ text: h.parts }]
            })),
            generationConfig: {
                maxOutputTokens: 500,
            },
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        return response.text();
    } catch (error: any) {
        console.error("Gemini AI Error:", error.message);
        return "I am currently experiencing some connectivity issues with my cultural knowledge base. Please try again in a moment!";
    }
};

/**
 * Specialized utility for generating a 3-day trip plan
 */
export const generateTripPlan = async (stateName: string, interests: string) => {
    const prompt = `${SYSTEM_PROMPT} 
    Create a detailed 3-day cultural and historical trip plan for the state of ${stateName}. 
    The user is interested in: ${interests}.
    Format the output with Day 1, Day 2, and Day 3 headers and keep it concise but vivid.`;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        return "Failed to generate a custom trip plan. Please try again!";
    }
};

/**
 * Specialized utility for generating a short cultural story
 */
export const generateCulturalStory = async (stateName: string) => {
    const prompt = `${SYSTEM_PROMPT}
    Tell me a short, engaging legend or folk story from the state of ${stateName}. 
    Make it feel magical and educational, suitable for someone discovering Indian culture.`;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        return "The storytellers are currently resting. Try again soon!";
    }
};

/**
 * Generates a full district profile including history, culture, and highlights.
 */
export const generateDistrictProfile = async (districtName: string, stateName: string) => {
    const prompt = `${SYSTEM_PROMPT}
    Generate a detailed cultural and historical profile for the district of ${districtName} in the state of ${stateName}.
    Provide the response in the following structured format (plain text but clearly labelled):
    DESCRIPTION: (A 3-sentence evocative summary)
    HISTORY: (2 sentences on origins or key events)
    CULTURE: (2 sentences on local festivals or arts)
    HIGHLIGHTS: (List 3 specific places or things to do as short phrases)
    CONNECTIVITY: (How to reach it by air/rail/road)
    IMAGES: (3 descriptive keywords for Unsplash images related to this district)`;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        throw new Error("Failed to consult the digital archives for this district.");
    }
};

/**
 * Generates custom travel packages with agency names and guidance.
 */
export const generateTravelPackages = async (preferences: {
    from: string;
    to: string;
    guests: { adults: number; children: number };
    budget: string;
    interests: string[];
    stayType: string;
    food: string;
}) => {
    const prompt = `${SYSTEM_PROMPT}
    Act as "Bharat Yatra", a premium Indian travel agency. 
    Create a highly detailed travel package from ${preferences.from} to ${preferences.to}.
    
    USER PREFERENCES:
    - Travelers: ${preferences.guests.adults} Adults, ${preferences.guests.children} Children
    - Budget Tier: ${preferences.budget}
    - Interests: ${preferences.interests.join(', ')}
    - Stay Type: ${preferences.stayType}
    - Food: ${preferences.food}

    RESPONSE FORMAT (Exhaustive & Structured):
    PACKAGE NAME: (A creative name)
    DURATION: (e.g., 5 Days / 4 Nights)
    TOTAL COST: (INR range for the whole group)
    ACCOMMODATION: (Specific hotel tier and room type)
    TRANSPORTATION: (Mode of travel and local guidance)
    MEALS: (Meal plan details based on ${preferences.food})

    DAILY ITINERARY:
    (Provide a detailed plan for each day, e.g., Day 1: Arrival & ..., Day 2: ..., etc.)

    ADDITIONAL SERVICES:
    - Travel Insurance: Included
    - Tour Guide: Private Guide Included
    - Emergency Support: 24/7 Priority Support

    AGENCY GUIDANCE:
    (One paragraph of expert advice from Bharat Yatra for this specific route)

    DOCUMENTS REQUIRED:
    - ID Proof (Aadhar/Voter ID)
    - Regional permits (if applicable)`;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.warn("Gemini API failed, using premium fallback mock...");
        return `PACKAGE NAME: The Royal ${preferences.to} Odyssey
DURATION: 5 Days / 4 Nights
TOTAL COST: ₹35,000 - ₹55,000 (Based on ${preferences.stayType})
ACCOMMODATION: Premium ${preferences.stayType} & Heritage Stays
TRANSPORTATION: Private AC SUV with Chauffeur
MEALS: Daily Breakfast & Gourmet Dinner (${preferences.food} Menu)

DAILY ITINERARY:
Day 1: Arrival & Local Welcome. Settle into the exclusive property and enjoy a traditional introductory banquet.
Day 2: The Grand Exploration. A fully guided private tour of the most iconic landmarks, uncovering centuries of untold history.
Day 3: Immersive Culture Tour. Experience local artisan workshops, taste regional delicacies, and explore vibrant ancient bazaars.
Day 4: Nature & Relaxation. A peaceful premium retreat to the scenic outskirts for sunset views.
Day 5: Departure. Farewell breakfast and a smooth private transfer to the airport.

AGENCY GUIDANCE:
Pack light, comfortable attire for daytime exploration and a smart-casual outfit for our curated dining experiences. Our local guide will handle all logistics so you can simply relax!

DOCUMENTS REQUIRED:
- Valid Government ID (Aadhar/Passport)
- Bharat Yatra Booking Voucher
- Pre-filled Travel Insurance Form`;
    }
};
