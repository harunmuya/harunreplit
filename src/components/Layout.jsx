import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="flex h-screen bg-dark-bg text-gray-100 font-sans overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col md:ml-64 ml-0 transition-all duration-300">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6 relative">
                    <div className="max-w-7xl mx-auto space-y-8 pb-20">
                        {children}
                    </div>
                    {/* Background Gradient Effect - subtle orange glow */}
                    <div className="fixed top-20 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[128px] pointer-events-none -z-10" />
                    <div className="fixed bottom-0 left-64 w-[400px] h-[400px] bg-orange-900/10 rounded-full blur-[96px] pointer-events-none -z-10" />
                </main>
            </div>
        </div>
    );
};

export default Layout;
