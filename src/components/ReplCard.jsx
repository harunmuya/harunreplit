import React from 'react';
import { MoreVertical, Play, Box } from 'lucide-react';

const ReplCard = ({ title, language, timeAgo, isPrivate = false }) => {
    return (
        <div className="group bg-dark-card border border-dark-border hover:border-orange-500/50 rounded-xl p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 cursor-pointer flex flex-col h-[200px]">
            <div className="flex justify-between items-start mb-3">
                <div className="p-2 bg-dark-bg rounded-lg border border-dark-border group-hover:border-orange-500/30 transition-colors">
                    {/* Placeholder for Language Icon */}
                    <Box size={20} className="text-orange-500" />
                </div>
                <button className="text-gray-500 hover:text-white transition-colors">
                    <MoreVertical size={16} />
                </button>
            </div>

            <h3 className="text-base font-semibold text-gray-100 mb-1 line-clamp-1 group-hover:text-orange-400 transition-colors">{title}</h3>
            <p className="text-xs text-gray-500 mb-4">{language} • {timeAgo}</p>

            <div className="mt-auto flex items-center justify-between">
                <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-dark-card" title="User 1"></div>
                    <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-dark-card" title="User 2"></div>
                </div>

                <button className="opacity-0 group-hover:opacity-100 p-2 bg-orange-600 text-white rounded-full hover:bg-orange-500 transition-all transform scale-90 group-hover:scale-100 shadow-lg">
                    <Play size={14} fill="currentColor" />
                </button>
            </div>
        </div>
    );
};

export default ReplCard;
