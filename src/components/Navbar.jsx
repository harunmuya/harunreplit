import React, { useState } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <nav className="h-16 border-b border-dark-border bg-dark-bg/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6 pl-4 md:pl-64 transition-all">
                {/* Mobile Menu Button - Visible only on mobile */}
                <button
                    className="md:hidden p-2 text-gray-400 hover:text-white mr-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <Menu size={20} />
                </button>

                {/* Search Bar - Hidden on very small screens if not needed, or full width */}
                <div className="flex-1 max-w-2xl">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={16} className="text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search..."
                            className="block w-full pl-10 pr-3 py-2 border border-dark-border rounded-lg leading-5 bg-dark-card text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-dark-bg focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 sm:text-sm transition-all duration-200"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 hidden sm:flex items-center pointer-events-none">
                            <span className="text-gray-600 text-xs border border-dark-border px-1.5 py-0.5 rounded">Ctrl + K</span>
                        </div>
                    </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4 ml-4">
                    <button className="p-2 text-gray-400 hover:text-white hover:bg-dark-card rounded-lg transition-colors relative">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full border-2 border-dark-bg"></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 md:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <motion.div
                            initial={{ x: -250 }}
                            animate={{ x: 0 }}
                            exit={{ x: -250 }}
                            className="absolute top-0 left-0 h-full w-64 bg-dark-sidebar border-r border-dark-border p-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex justify-between items-center mb-8">
                                <span className="text-xl font-bold text-gray-100">HarunReplit</span>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400"><X size={20} /></button>
                            </div>
                            {/* We would replicate the sidebar content here or componentize it better. 
                         For now let's just show a simple list for the mobile menu. */}
                            <div className="space-y-4 text-gray-300">
                                <div className="p-2 hover:bg-dark-card rounded cursor-pointer">Home</div>
                                <div className="p-2 hover:bg-dark-card rounded cursor-pointer">Templates</div>
                                <div className="p-2 hover:bg-dark-card rounded cursor-pointer">My Repls</div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
