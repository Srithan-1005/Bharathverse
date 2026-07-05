import React, { useState } from "react";
import { Volume2, VolumeX, Play, Pause, Music } from "lucide-react";
import { motion } from "framer-motion";

interface SoundOfIndiaProps {
    stateId: string;
    stateName: string;
}

const SoundOfIndia: React.FC<SoundOfIndiaProps> = ({ stateId, stateName }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);

    // Mock audio mapping (In a real app, these would be Supabase URLs)
    const audioMap: Record<string, string> = {
        rajasthan: "Desert Folk - Sarangi strings",
        kerala: "Backwater Serenity - Vallam Kali rhythm",
        punjab: "Bhangra Energy - Dhol beats",
        maharashtra: "Powada Legacies - Traditional chants",
        ladakh: "Monastery Chimes - Tibetan bowls",
    };

    const currentSound = audioMap[stateId] || "Regional Ambient Sound";

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed bottom-24 right-6 z-40 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl flex items-center gap-4 text-white"
        >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${isPlaying ? 'bg-saffron animate-pulse' : 'bg-white/10'}`}>
                <Music size={20} />
            </div>
            
            <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-saffron">Sound of {stateName}</span>
                <span className="text-sm font-medium truncate w-40">{currentSound}</span>
            </div>

            <div className="flex items-center gap-2 border-l border-white/10 pl-4">
                <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all active:scale-90"
                >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button 
                    onClick={() => setVolume(v => v === 0 ? 0.5 : 0)}
                    className="text-white/60 hover:text-white transition-colors"
                >
                    {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
            </div>

            {/* Volume Slider */}
            <div className="hidden md:flex items-center gap-2">
                <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.1" 
                    value={volume} 
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-16 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-saffron"
                />
            </div>
        </motion.div>
    );
};

export default SoundOfIndia;
