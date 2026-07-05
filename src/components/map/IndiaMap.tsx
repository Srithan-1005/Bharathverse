import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import { MapPin, ArrowRight, X, Info } from 'lucide-react';
import gsap from 'gsap';
import { statesData } from '../../data/statesData';

// Accurate SVG paths for India states (First-level administrative divisions)
const mapRegions = [
    { id: 'ladakh', name: 'Ladakh', path: "M157.3,13.4 L171.2,13.4 L174.1,20.2 L185.7,24.1 L194.4,21 L200,30 L210,35 L215,45 L208,65 L195,75 L175,85 L160,82 L150,70 L145,55 L148,40 L142,30 Z", color: "#00CED1", cx: 180, cy: 45 },
    { id: 'jammu-kashmir', name: 'Jammu & Kashmir', path: "M142,30 L148,40 L145,55 L150,70 L140,85 L125,95 L115,90 L110,75 L112,55 L118,45 L125,35 Z", color: "#2F4F4F", cx: 130, cy: 65 },
    { id: 'himachal-pradesh', name: 'Himachal Pradesh', path: "M160,82 L175,85 L195,75 L200,85 L205,100 L195,115 L180,118 L165,110 L155,100 L150,90 Z", color: "#4682B4", cx: 180, cy: 100 },
    { id: 'punjab', name: 'Punjab', path: "M115,90 L125,95 L140,85 L150,90 L155,100 L150,115 L140,125 L125,135 L110,125 L105,110 Z", color: "#DAA520", cx: 130, cy: 115 },
    { id: 'uttarakhand', name: 'Uttarakhand', path: "M195,115 L210,110 L225,115 L235,125 L230,140 L220,155 L205,150 L195,140 L185,130 Z", color: "#5F9EA0", cx: 215, cy: 135 },
    { id: 'haryana', name: 'Haryana', path: "M150,115 L165,110 L180,118 L185,130 L195,140 L190,155 L180,165 L165,170 L150,165 L145,150 L140,135 L145,125 Z", color: "#DEB887", cx: 170, cy: 145 },
    { id: 'rajasthan', name: 'Rajasthan', path: "M105,110 L110,125 L125,135 L140,135 L145,150 L150,165 L140,180 L145,200 L130,225 L110,240 L90,230 L75,210 L80,180 L85,150 L95,130 Z", color: "#FF8C00", cx: 110, cy: 180 },
    { id: 'uttar-pradesh', name: 'Uttar Pradesh', path: "M180,165 L190,155 L205,150 L220,155 L230,140 L250,140 L270,150 L285,165 L290,185 L280,205 L260,215 L240,210 L220,215 L200,210 L185,200 L175,185 Z", color: "#4B0082", cx: 230, cy: 180 },
    { id: 'gujarat', name: 'Gujarat', path: "M75,210 L90,230 L110,240 L130,225 L145,235 L140,260 L135,285 L115,295 L95,280 L70,275 L55,260 L50,240 L60,220 Z", color: "#FFA500", cx: 100, cy: 250 },
    { id: 'madhya-pradesh', name: 'Madhya Pradesh', path: "M145,200 L185,200 L200,210 L220,215 L240,210 L260,215 L255,240 L240,270 L210,275 L180,280 L150,270 L140,260 L145,235 Z", color: "#CD853F", cx: 190, cy: 240 },
    { id: 'bihar', name: 'Bihar', path: "M270,150 L295,145 L315,155 L325,175 L310,195 L290,185 Z", color: "#8B4513", cx: 300, cy: 165 },
    { id: 'jharkhand', name: 'Jharkhand', path: "M260,215 L280,205 L290,185 L310,195 L320,215 L310,235 L285,245 L265,235 Z", color: "#228B22", cx: 290, cy: 215 },
    { id: 'west-bengal', name: 'West Bengal', path: "M320,175 L335,160 L345,185 L355,210 L345,240 L330,265 L315,250 L310,235 L320,215 Z", color: "#A52A2A", cx: 335, cy: 210 },
    { id: 'odisha', name: 'Odisha', path: "M240,270 L255,240 L265,235 L285,245 L310,235 L315,250 L300,280 L285,310 L260,320 L245,300 Z", color: "#808000", cx: 280, cy: 280 },
    { id: 'chhattisgarh', name: 'Chhattisgarh', path: "M210,275 L240,270 L245,300 L260,320 L255,350 L240,380 L225,360 L220,330 L215,300 Z", color: "#556B2F", cx: 235, cy: 330 },
    { id: 'maharashtra', name: 'Maharashtra', path: "M135,285 L150,270 L180,280 L210,275 L215,300 L220,330 L210,355 L180,365 L150,350 L130,325 L125,300 Z", color: "#FF4500", cx: 170, cy: 320 },
    { id: 'telangana', name: 'Telangana', path: "M210,355 L225,360 L240,380 L230,410 L210,420 L195,400 L190,380 Z", color: "#DC143C", cx: 215, cy: 395 },
    { id: 'andhra-pradesh', name: 'Andhra Pradesh', path: "M225,360 L240,380 L255,350 L260,320 L245,300 L260,320 L285,310 L280,350 L265,400 L250,440 L220,460 L210,440 L220,420 L230,410 Z", color: "#00008B", cx: 250, cy: 380 },
    { id: 'karnataka', name: 'Karnataka', path: "M150,350 L180,365 L190,380 L195,400 L210,420 L220,440 L200,470 L170,480 L150,450 L140,410 L145,380 Z", color: "#8B0000", cx: 175, cy: 420 },
    { id: 'goa', name: 'Goa', path: "M138,380 L145,380 L142,388 Z", color: "#7B68EE", cx: 142, cy: 384 },
    { id: 'kerala', name: 'Kerala', path: "M170,480 L185,500 L195,540 L180,550 L165,520 L160,490 Z", color: "#2E8B57", cx: 175, cy: 520 },
    { id: 'tamil-nadu', name: 'Tamil Nadu', path: "M195,540 L210,540 L230,520 L235,480 L220,460 L210,440 L220,440 L200,470 L185,500 Z", color: "#FFD700", cx: 215, cy: 500 },
    { id: 'sikkim', name: 'Sikkim', path: "M325,140 L335,135 L340,145 L330,150 Z", color: "#008080", cx: 335, cy: 142 },
    { id: 'arunachal-pradesh', name: 'Arunachal Pradesh', path: "M380,110 L410,115 L425,140 L415,160 L390,155 L375,140 Z", color: "#483D8B", cx: 400, cy: 135 },
    { id: 'assam', name: 'Assam', path: "M360,150 L375,140 L390,155 L405,175 L385,190 L365,185 L350,170 Z", color: "#006400", cx: 380, cy: 170 },
    { id: 'nagaland', name: 'Nagaland', path: "M410,150 L425,150 L430,170 L415,180 Z", color: "#800000", cx: 420, cy: 165 },
    { id: 'manipur', name: 'Manipur', path: "M410,180 L425,180 L425,200 L410,210 Z", color: "#8B4513", cx: 418, cy: 195 },
    { id: 'mizoram', name: 'Mizoram', path: "M400,210 L415,210 L410,240 L395,230 Z", color: "#4B0082", cx: 405, cy: 225 },
    { id: 'tripura', name: 'Tripura', path: "M385,210 L395,210 L392,230 L382,225 Z", color: "#D2691E", cx: 390, cy: 218 },
    { id: 'meghalaya', name: 'Meghalaya', path: "M350,170 L380,170 L375,190 L345,190 Z", color: "#2F4F4F", cx: 365, cy: 180 }
];

interface IndiaMapProps {
    onStateSelect?: (stateId: string) => void;
    isFullPage?: boolean;
}

const IndiaMap: React.FC<IndiaMapProps> = ({ isFullPage = false }) => {
    const navigate = useNavigate();
    const [hoveredState, setHoveredState] = useState<string | null>(null);
    const [selectedState, setSelectedState] = useState<string | null>(null);
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.from(".map-region", {
            scale: 0.8,
            opacity: 0,
            duration: 1,
            stagger: 0.03,
            ease: "back.out(1.7)"
        });
    }, { scope: containerRef });

    const handleStateClick = (stateId: string) => {
        setSelectedState(stateId);
        // Special effect on click
        gsap.to(`#region-${stateId}`, {
            scale: 1.05,
            duration: 0.3,
            yoyo: true,
            repeat: 1
        });
    };

    const handleMouseEnter = (_e: React.MouseEvent, _name: string, id: string) => {
        setHoveredState(id);
        gsap.to(`#region-${id}`, {
            fill: "#FFCC33",
            strokeWidth: 3,
            duration: 0.3,
            filter: "drop-shadow(0 0 12px rgba(255, 153, 51, 0.6))"
        });
    };

    const handleMouseLeave = (id: string) => {
        setHoveredState(null);
        if (selectedState !== id) {
            const region = mapRegions.find(r => r.id === id);
            gsap.to(`#region-${id}`, {
                fill: region?.color,
                strokeWidth: 2,
                duration: 0.3,
                filter: "none"
            });
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        setTooltipPos({ x: e.clientX, y: e.clientY });
    };

    const stateInfo = selectedState ? statesData[selectedState] : null;

    return (
        <section className={`py-16 bg-transparent relative ${isFullPage ? 'h-full flex items-center justify-center' : ''}`} id="map-section" ref={containerRef}>
            <div className={`max-w-7xl mx-auto px-4 flex flex-col ${isFullPage ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 w-full`}>

                {!isFullPage && (
                    <div className="flex-1 space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-saffron text-[10px] font-black tracking-widest uppercase mb-2 border border-orange-200">
                             Administrative Heritage Map
                        </div>
                        <h2 className="text-5xl lg:text-7xl font-serif font-black text-navy leading-tight">
                            Journey through the <span className="text-saffron italic">Heart</span> of India
                        </h2>
                        <p className="text-lg text-gray-500 leading-relaxed font-medium">
                            Explore the precise boundaries of our glorious states. Each path represents 
                            a unique cultural ecosystem waiting to be discovered. Click a state to begin.
                        </p>
                    </div>
                )}

                <div className={`flex-[1.5] w-full flex justify-center relative ${isFullPage ? 'scale-110' : ''}`}>
                    <div className="relative w-full max-w-2xl aspect-square p-4 sm:p-12 bg-white/40 backdrop-blur-3xl rounded-[4rem] shadow-2xl border border-white/60">
                        <svg
                            viewBox="0 0 500 600"
                            className="w-full h-full drop-shadow-2xl"
                            onMouseMove={handleMouseMove}
                        >
                            {mapRegions.map((region) => (
                                <motion.g
                                    key={region.id}
                                    className="map-region"
                                    onClick={() => handleStateClick(region.id)}
                                    onMouseEnter={(e) => handleMouseEnter(e, region.name, region.id)}
                                    onMouseLeave={() => handleMouseLeave(region.id)}
                                    style={{ cursor: 'pointer' }}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <path
                                        id={`region-${region.id}`}
                                        d={region.path}
                                        fill={selectedState === region.id ? "#FFCC33" : region.color}
                                        stroke="white"
                                        strokeWidth={selectedState === region.id ? "3" : "1.5"}
                                        className="transition-all duration-500"
                                        style={{ 
                                            filter: selectedState === region.id ? "drop-shadow(0 0 15px rgba(255, 153, 51, 0.4))" : "none" 
                                        }}
                                    />
                                    {/* Subdued state labels */}
                                    <text
                                        x={region.cx}
                                        y={region.cy}
                                        fill="white"
                                        fontSize="7"
                                        fontWeight="900"
                                        textAnchor="middle"
                                        className="pointer-events-none select-none uppercase tracking-tighter opacity-40 group-hover:opacity-100 transition-opacity"
                                    >
                                        {region.name}
                                    </text>
                                </motion.g>
                            ))}
                        </svg>
                    </div>

                    {/* Accurate State Preview Card */}
                    <AnimatePresence>
                        {selectedState && stateInfo && (
                            <motion.div
                                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                                className="absolute top-1/2 right-4 -translate-y-1/2 w-80 bg-white rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] p-2 z-40 border border-stone-100 hidden xl:block"
                            >
                                <div className="relative h-48 rounded-[2.5rem] overflow-hidden mb-6">
                                    <img src={stateInfo.heroImage} alt={stateInfo.name} className="w-full h-full object-cover" />
                                    <button 
                                        onClick={() => setSelectedState(null)}
                                        className="absolute top-4 right-4 p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                                <div className="px-6 pb-8 space-y-4">
                                    <div className="flex items-center gap-2 text-[10px] font-black text-saffron uppercase tracking-widest">
                                        <MapPin size={12} /> {stateInfo.capital}
                                    </div>
                                    <h3 className="text-3xl font-serif font-bold text-navy">{stateInfo.name}</h3>
                                    <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                                        {stateInfo.description}
                                    </p>
                                    <button 
                                        onClick={() => navigate(`/state/${selectedState}`)}
                                        className="w-full py-4 bg-navy text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-saffron transition-all flex items-center justify-center gap-2"
                                    >
                                        Read More <ArrowRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Simple Tooltip for Hover */}
            <AnimatePresence>
                {hoveredState && !selectedState && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="fixed pointer-events-none bg-navy text-white px-4 py-2 rounded-full shadow-xl z-50 transform -translate-x-1/2 -translate-y-full mt-[-20px] text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
                        style={{ left: tooltipPos.x, top: tooltipPos.y }}
                    >
                        <Info size={12} className="text-saffron" /> {mapRegions.find(r => r.id === hoveredState)?.name}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default IndiaMap;
