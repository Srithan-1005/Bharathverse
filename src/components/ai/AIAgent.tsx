import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, MapPin, BookOpen, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { chatWithBharatAI, generateTripPlan, generateCulturalStory } from '../../lib/gemini';

interface Message {
    id: string;
    type: 'bot' | 'user';
    text: string;
}

type AITool = 'chat' | 'planner' | 'stories';

const AIAgent: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<AITool>('chat');
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            type: 'bot',
            text: 'Namaste! I am Bharat Assistant, your AI cultural guide. How can I help you explore India today?',
        },
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg = input.trim();
        setInput('');

        if (activeTab === 'chat') {
            const userMessage: Message = { id: Date.now().toString(), type: 'user', text: userMsg };
            setMessages((prev) => [...prev, userMessage]);
            
            setLoading(true);
            const response = await chatWithBharatAI(userMsg);
            const botMessage: Message = { id: (Date.now() + 1).toString(), type: 'bot', text: response };
            setMessages((prev) => [...prev, botMessage]);
            setLoading(false);
        } else if (activeTab === 'planner') {
            setLoading(true);
            const plan = await generateTripPlan(userMsg, "general tourism and culture");
            setMessages((prev) => [...prev, { id: Date.now().toString(), type: 'user', text: `Plan a trip to ${userMsg}` }]);
            setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), type: 'bot', text: plan }]);
            setLoading(false);
        } else if (activeTab === 'stories') {
            setLoading(true);
            const story = await generateCulturalStory(userMsg);
            setMessages((prev) => [...prev, { id: Date.now().toString(), type: 'user', text: `Tell me a story about ${userMsg}` }]);
            setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), type: 'bot', text: story }]);
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="mb-4 w-[350px] md:w-[450px] h-[600px] bg-indigo-950/95 backdrop-blur-xl border border-white/20 rounded-3xl flex flex-col overflow-hidden shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-5 bg-gradient-to-r from-saffron/20 to-indigo-900/40 border-b border-white/10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-saffron flex items-center justify-center shadow-lg transform rotate-3">
                                        <Bot size={22} className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-bold text-white tracking-wide">Bharat Assistant</h3>
                                        <div className="flex items-center gap-1.5">
                                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
                                            <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest">Enlightened AI</span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors bg-white/5 p-2 rounded-xl">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Tabs */}
                            <div className="flex gap-2 p-1 bg-black/20 rounded-xl">
                                <TabButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={<MessageSquare size={14} />} label="Chat" />
                                <TabButton active={activeTab === 'planner'} onClick={() => setActiveTab('planner')} icon={<MapPin size={14} />} label="Planner" />
                                <TabButton active={activeTab === 'stories'} onClick={() => setActiveTab('stories')} icon={<BookOpen size={14} />} label="Stories" />
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-hide bg-black/10">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center shadow-md ${msg.type === 'user' ? 'bg-indigo-600' : 'bg-saffron'}`}>
                                            {msg.type === 'user' ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
                                        </div>
                                        <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.type === 'user'
                                            ? 'bg-indigo-600 text-white rounded-tr-none shadow-indigo-900/20 shadow-lg'
                                            : 'bg-white/10 text-white rounded-tl-none border border-white/10 backdrop-blur-md shadow-black/20 shadow-lg'}`}>
                                            <p className="whitespace-pre-wrap">{msg.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                                        <Loader2 className="w-4 h-4 text-saffron animate-spin" />
                                        <span className="text-xs text-white/60 italic">Consulting the ancient wisdom...</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-5 bg-black/30 border-t border-white/10">
                            <div className="relative group">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder={activeTab === 'chat' ? "Ask anything about India..." : activeTab === 'planner' ? "Enter a state name..." : "Name a state for a story..."}
                                    className="w-full bg-white/10 border border-white/10 rounded-2xl py-4 pl-5 pr-14 text-sm text-white focus:outline-none focus:border-saffron/50 transition-all placeholder:text-white/30"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={loading}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-saffron hover:bg-orange-500 flex items-center justify-center text-white transition-all shadow-lg active:scale-90 disabled:opacity-50"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-tr from-saffron to-orange-500 shadow-[0_8px_30px_rgb(249,115,22,0.3)] flex items-center justify-center text-white hover:rotate-6 transition-all group overflow-hidden"
            >
                {isOpen ? <X size={28} /> : (
                    <>
                        <Sparkles size={28} className="z-10" />
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    </>
                )}
            </motion.button>
        </div>
    );
};

const TabButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
    <button
        onClick={onClick}
        className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${active ? 'bg-saffron text-white shadow-md' : 'text-white/40 hover:text-white/70 hover:bg-white/5'}`}
    >
        {icon}
        {label}
    </button>
);

export default AIAgent;
