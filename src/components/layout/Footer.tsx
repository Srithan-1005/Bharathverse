import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-navy/80 backdrop-blur-md text-white pt-12 pb-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif font-bold text-saffron">Bharat Verse</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            An Interactive Digital Ecosystem for Living Indian Culture. Preserving heritage through technology.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-emerald">Explore</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="/culture" className="hover:text-saffron transition">Culture & Traditions</a></li>
                            <li><a href="/tourism" className="hover:text-saffron transition">Tourism</a></li>
                            <li><a href="/food" className="hover:text-saffron transition">Indian Cuisine</a></li>
                            <li><a href="/map" className="hover:text-saffron transition">Interactive Map</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-emerald">Project</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="/about" className="hover:text-saffron transition">About Us</a></li>
                            <li><a href="/vision" className="hover:text-saffron transition">Vision & Mission</a></li>
                            <li><a href="/research" className="hover:text-saffron transition">Research</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-emerald">Connect</h4>
                        <div className="flex space-x-4 mb-4">
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-saffron transition"><Facebook size={18} /></a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-saffron transition"><Twitter size={18} /></a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-saffron transition"><Instagram size={18} /></a>
                        </div>
                        <div className="flex items-center gap-2 text-gray-300 text-sm">
                            <Mail size={16} /> contact@bharatverse.in
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Bharat Verse. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
