import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Upload, CheckCircle } from 'lucide-react';
import { apiCall } from '../utils/api';

const Contribute = () => {
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        state: '',
        category: '',
        title: '',
        description: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await apiCall('/contributions/submit', 'POST', {
                type: formData.category.toLowerCase(),
                stateId: formData.state.toLowerCase().replace(/\s+/g, '-'),
                title: formData.title,
                content: formData.description
            });
            setSubmitted(true);
        } catch (err: any) {
            setError(err.message || 'Failed to submit contribution. Make sure you are logged in.');
        } finally {
            setLoading(false);
        }
    };

    // States list for dropdown
    const states = [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
        "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
        "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
        "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
        "Uttarakhand", "West Bengal", "Delhi"
    ];

    if (submitted) {
        return (
            <div className="min-h-screen flex flex-col bg-stone-50">
                <Navbar />
                <main className="flex-grow flex flex-col items-center justify-center p-4">
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-emerald-100 text-center max-w-lg w-full">
                        <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle className="w-8 h-8 text-emerald" />
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-navy mb-2">Submission Received!</h2>
                        <p className="text-gray-600 mb-6">
                            Thank you for contributing to Bharat Verse. Your submission has been sent for moderation and will be live once approved.
                        </p>
                        <button
                            onClick={() => {
                                setFormData({ state: '', category: '', title: '', description: '' });
                                setSubmitted(false);
                            }}
                            className="mt-4 px-8 py-3 bg-saffron text-white rounded-xl font-bold uppercase tracking-widest text-sm hover:scale-105 hover:bg-orange-600 transition-all shadow-lg"
                        >
                            Submit another entry
                        </button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-stone-50">
            <Navbar />
            <main className="max-w-3xl mx-auto px-4 py-12 w-full flex-grow">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-orange-100">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-serif font-bold text-navy mb-2">Contribute Culture</h1>
                        <p className="text-gray-600">Share your knowledge and help preserve Indian heritage.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm border border-red-100 mb-6">
                                {error}
                            </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select State</label>
                                <select
                                    name="state"
                                    required
                                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-saffron focus:ring-saffron py-2 px-3 border"
                                    value={formData.state}
                                    onChange={handleChange}
                                >
                                    <option value="">-- Select State --</option>
                                    {states.map(state => <option key={state} value={state}>{state}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    name="category"
                                    required
                                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-saffron focus:ring-saffron py-2 px-3 border"
                                    value={formData.category}
                                    onChange={handleChange}
                                >
                                    <option value="">-- Select Category --</option>
                                    <option value="Festival">Festival</option>
                                    <option value="Food">Food & Cuisine</option>
                                    <option value="Dance">Dance & Music</option>
                                    <option value="Art">Art & Craft</option>
                                    <option value="Tradition">Tradition & Rituals</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input
                                name="title"
                                type="text"
                                required
                                placeholder="e.g., The Legend of Diwali"
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-saffron focus:ring-saffron py-2 px-3 border"
                                value={formData.title}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                name="description"
                                rows={5}
                                required
                                placeholder="Describe the cultural element in detail..."
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-saffron focus:ring-saffron py-2 px-3 border"
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-saffron transition-colors cursor-pointer bg-gray-50">
                                <div className="space-y-1 text-center">
                                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                    <div className="flex text-sm text-gray-600">
                                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-saffron hover:text-orange-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-saffron">
                                            <span>Upload a file</span>
                                            <input type="file" className="sr-only" />
                                        </label>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-saffron hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron transition-all hover:scale-[1.02] ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'Submitting...' : 'Submit Contribution'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Contribute;
