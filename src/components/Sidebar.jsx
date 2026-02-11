import React from 'react';
import { Home, LayoutTemplate, FolderOpen, Github, Settings, Plus } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${active
                ? 'bg-orange-500/10 text-orange-500'
                : 'text-gray-400 hover:bg-dark-card hover:text-gray-200'
                }`}
        >
            <Icon size={18} className={active ? 'text-orange-500' : 'text-gray-400 group-hover:text-gray-200'} />
            {label}
        </button>
    );
};

const Sidebar = () => {
    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-dark-sidebar border-r border-dark-border hidden md:flex flex-col p-4 z-50">
            {/* Logo Area */}
            <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-xl font-bold text-gray-100 tracking-tight">HarunReplit</span>
            </div>

            {/* Main Navigation */}
            <div className="space-y-1 flex-1">
                <div className="mb-4">
                    <button className="w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-orange-900/20">
                        <Plus size={18} />
                        <span>Create Repl</span>
                    </button>
                </div>

                <div className="space-y-1">
                    <SidebarItem icon={Home} label="Home" active />
                    <SidebarItem icon={LayoutTemplate} label="Templates" />
                    <SidebarItem icon={FolderOpen} label="My Repls" />
                    <SidebarItem icon={Github} label="Github" />
                </div>

                <div className="mt-8">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">Library</h3>
                    <SidebarItem icon={Settings} label="Settings" />
                </div>
            </div>

            {/* User Profile Snippet (Bottom) */}
            <div className="mt-auto pt-4 border-t border-dark-border">
                <button className="w-full flex items-center gap-3 px-2 py-2 p-1 rounded-lg hover:bg-dark-card transition-colors text-left">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-orange-700 flex items-center justify-center text-xs font-bold text-white border border-dark-border">
                        U
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium text-gray-200 truncate">User</p>
                        <p className="text-xs text-gray-500 truncate">@username</p>
                    </div>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
