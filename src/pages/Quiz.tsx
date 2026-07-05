import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Trophy, Check, X, Timer, RefreshCw } from 'lucide-react';
import { db } from '../utils/api';
import { supabase } from '../lib/supabase';

const questions = [
    {
        id: 1,
        question: "Which state is known as the 'Land of Five Rivers'?",
        options: ["Punjab", "Gujarat", "Kerala", "Assam"],
        answer: "Punjab"
    },
    {
        id: 2,
        question: "What is the traditional dance form of Tamil Nadu?",
        options: ["Kathak", "Bharatanatyam", "Odissi", "Kuchipudi"],
        answer: "Bharatanatyam"
    },
    {
        id: 3,
        question: "Which festival is known as the 'Festival of Lights'?",
        options: ["Holi", "Eid", "Diwali", "Navratri"],
        answer: "Diwali"
    },
    {
        id: 4,
        question: "The 'Hawa Mahal' is located in which city?",
        options: ["Udaipur", "Jodhpur", "Jaipur", "Delhi"],
        answer: "Jaipur"
    },
    {
        id: 5,
        question: "Which state is famous for the 'Kaziranga National Park'?",
        options: ["West Bengal", "Assam", "Manipur", "Sikkim"],
        answer: "Assam"
    }
];

const Quiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [timeLeft, setTimeLeft] = useState(15);
    const timerRef = useRef<any>(null);

    useEffect(() => {
        if (!showScore && !selectedOption) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        handleAnswerClick(''); // Time's up
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timerRef.current);
    }, [currentQuestion, selectedOption, showScore]);

    const handleAnswerClick = (option: string) => {
        if (selectedOption !== null) return;
        clearInterval(timerRef.current);
        setSelectedOption(option);

        const isCorrect = option === questions[currentQuestion].answer;
        const newScore = isCorrect ? score + 1 : score;
        if (isCorrect) setScore(newScore);

        setTimeout(async () => {
            const nextQuestion = currentQuestion + 1;
            if (nextQuestion < questions.length) {
                setCurrentQuestion(nextQuestion);
                setSelectedOption(null);
                setTimeLeft(15);
            } else {
                setShowScore(true);
                // Save score & award XP to Supabase
                try {
                    const { data: { user } } = await supabase.auth.getUser();
                    if (user) {
                        const perfLevel = getPerformanceLevelByScore(newScore);
                        await db.saveActivityScore({
                            score: newScore,
                            total: questions.length,
                            type: 'quiz',
                            level: perfLevel.level,
                            stateId: 'General India',
                            metadata: { percentage: Math.round((newScore / questions.length) * 100) }
                        });
                        // Award XP: 100 per correct answer
                        await db.awardXP(user.id, newScore * 100);
                        // Award first_quiz badge
                        await db.addBadge(user.id, { id: 'first_quiz', name: 'Brainiac' });
                        // Award perfect_score badge if 100%
                        if (newScore === questions.length) {
                            await db.addBadge(user.id, { id: 'perfect_score', name: 'Achiever' });
                        }
                    }
                } catch (err) {
                    console.error('Failed to save quiz score:', err);
                }
            }
        }, 1500);
    };

    const getPerformanceLevelByScore = (s: number) => {
        const percentage = (s / questions.length) * 100;
        if (percentage === 100) return { level: 'India Expert', color: 'text-emerald-600', bg: 'bg-green-50' };
        if (percentage >= 60) return { level: 'Explorer', color: 'text-saffron', bg: 'bg-orange-50' };
        return { level: 'Beginner', color: 'text-gray-500', bg: 'bg-gray-50' };
    };

    const getPerformanceLevel = () => getPerformanceLevelByScore(score);

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowScore(false);
        setSelectedOption(null);
        setTimeLeft(15);
    };

    const performance = getPerformanceLevel();

    return (
        <div className="min-h-screen flex flex-col bg-stone-50">
            <Navbar />
            <main className="flex-grow py-12 px-4 max-w-4xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <h1 className="text-5xl font-serif font-bold text-navy mb-4">Bharath <span className="text-saffron">Brainiac</span></h1>
                    <p className="text-gray-600">Master the secrets of the subcontinent.</p>
                </motion.div>

                <AnimatePresence mode="wait">
                    {showScore ? (
                        <motion.div
                            key="result"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white p-12 rounded-[2.5rem] shadow-2xl border border-orange-100 text-center relative overflow-hidden"
                        >
                            <div className={`absolute top-0 left-0 w-full h-2 ${performance.bg.replace('bg-', 'bg-')}`}></div>
                            <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
                            <h2 className="text-3xl font-bold text-navy mb-2">Knowledge Embarked!</h2>
                            <p className="text-lg text-gray-500 mb-8">You have reached the level of</p>

                            <div className={`${performance.bg} ${performance.color} inline-block px-8 py-4 rounded-full text-2xl font-black mb-8 border border-current/20`}>
                                {performance.level}
                            </div>

                            <p className="text-2xl text-navy mb-10 font-medium">
                                Final Score: <span className="font-bold text-saffron">{score}</span> / {questions.length}
                            </p>

                            <button
                                onClick={resetQuiz}
                                className="group flex items-center gap-3 bg-navy text-white px-10 py-4 rounded-full hover:bg-blue-900 transition-all shadow-lg mx-auto"
                            >
                                <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
                                Try Again
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="question"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                            className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-blue-50 relative"
                        >
                            {/* Timer Bar */}
                            <div className="absolute top-0 left-0 h-1.5 bg-gray-100 w-full overflow-hidden rounded-t-full">
                                <motion.div
                                    initial={{ width: '100%' }}
                                    animate={{ width: `${(timeLeft / 15) * 100}%` }}
                                    className={`h-full ${timeLeft < 5 ? 'bg-red-500' : 'bg-saffron'}`}
                                />
                            </div>

                            <div className="flex justify-between items-center mb-8 mt-2">
                                <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Question {currentQuestion + 1} of {questions.length}</span>
                                <div className={`flex items-center gap-2 font-bold ${timeLeft < 5 ? 'text-red-500 animate-pulse' : 'text-navy'}`}>
                                    <Timer size={18} /> {timeLeft}s
                                </div>
                            </div>

                            <h2 className="text-2xl font-serif font-bold text-navy mb-10 leading-snug">
                                {questions[currentQuestion].question}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {questions[currentQuestion].options.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => handleAnswerClick(option)}
                                        disabled={selectedOption !== null}
                                        className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 relative overflow-hidden group ${selectedOption === null
                                            ? 'bg-white border-gray-100 hover:border-saffron hover:shadow-md'
                                            : option === questions[currentQuestion].answer
                                                ? 'bg-green-50 border-green-500 text-green-700'
                                                : selectedOption === option
                                                    ? 'bg-red-50 border-red-500 text-red-700'
                                                    : 'bg-white border-gray-100 opacity-50'
                                            }`}
                                    >
                                        <div className="flex justify-between items-center relative z-10">
                                            <span className="font-bold text-lg">{option}</span>
                                            {selectedOption !== null && option === questions[currentQuestion].answer && <Check className="text-green-500" size={24} />}
                                            {selectedOption === option && option !== questions[currentQuestion].answer && <X className="text-red-500" size={24} />}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
};

export default Quiz;
