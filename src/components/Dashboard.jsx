import React from 'react';
import ReplCard from './ReplCard';
import { Plus, Terminal, Code2, Cpu, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const templates = [
    { name: 'Node.js', icon: Terminal, color: 'text-green-500', bg: 'bg-green-500/10' },
    { name: 'Python', icon: Code2, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { name: 'React', icon: Globe, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'C++', icon: Cpu, color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

const Dashboard = ({ onOpenRepl }) => {
    return (
        <div className="space-y-10">
            {/* Hero Section */}
            <section>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8"
                >
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Create something new</h1>
                        <p className="text-gray-400">Select a template or import from GitHub to get started.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-sm font-medium hover:bg-dark-border transition-colors">Import Repo</button>
                        <button
                            onClick={onOpenRepl}
                            className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-500 shadow-lg shadow-orange-900/20 transition-colors flex items-center gap-2"
                        >
                            <Plus size={16} />
                            <span>Create Repl</span>
                        </button>
                    </div>
                </motion.div>

                {/* Templates Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {templates.map((t, i) => (
                        <motion.button
                            key={t.name}
                            onClick={onOpenRepl}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex flex-col items-center gap-3 p-6 bg-dark-card border border-dark-border rounded-xl hover:border-orange-500/50 hover:bg-dark-card/80 transition-all group"
                        >
                            <div className={`p-3 rounded-lg ${t.bg} ${t.color} group-hover:scale-110 transition-transform`}>
                                <t.icon size={24} />
                            </div>
                            <span className="font-medium text-gray-300 group-hover:text-white">{t.name}</span>
                        </motion.button>
                    ))}
                </div>
            </section>

            {/* Recent Repls Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Recent Repls</h2>
                    <button className="text-sm text-orange-500 hover:text-orange-400 font-medium">View All</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    <div onClick={onOpenRepl}><ReplCard title="awesome-project-v2" language="React" timeAgo="2 hours ago" /></div>
                    <div onClick={onOpenRepl}><ReplCard title="learning-python" language="Python" timeAgo="1 day ago" /></div>
                    <div onClick={onOpenRepl}><ReplCard title="api-testing" language="Node.js" timeAgo="3 days ago" /></div>
                    <div onClick={onOpenRepl}><ReplCard title="portfolio-site" language="HTML/CSS" timeAgo="1 week ago" /></div>

                    {/* Add a "New" ghost card */}
                    <button onClick={onOpenRepl} className="border-2 border-dashed border-dark-border rounded-xl flex flex-col items-center justify-center p-6 text-gray-500 hover:text-orange-500 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all h-[200px] w-full">
                        <Plus size={32} className="mb-2" />
                        <span className="font-medium">New Repl</span>
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
