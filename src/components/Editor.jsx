import React from 'react';
import { Play, RotateCw, Layout, Settings, File, Folder, ChevronRight, X, MoreHorizontal } from 'lucide-react';

import { motion } from 'framer-motion';

const FileTreeItem = ({ name, type = 'file', active = false, indent = 0, onClick }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex items-center gap-2 px-2 py-1 text-sm cursor-pointer hover:bg-dark-card/50 transition-colors ${active ? 'bg-dark-card text-white' : 'text-gray-400'}`}
            style={{ paddingLeft: `${indent * 12 + 8}px` }}
            onClick={onClick}
        >
            {type === 'folder' && <ChevronRight size={14} className="text-gray-500" />}
            {type === 'file' && <File size={14} className="text-blue-400" />}
            <span>{name}</span>
        </motion.div>
    )
}

const Editor = ({ onBack }) => {
    const [isRunning, setIsRunning] = React.useState(false);
    const [activeFile, setActiveFile] = React.useState('App.jsx');
    const [consoleLogs, setConsoleLogs] = React.useState(['~/my-awesome-project $ npm run dev', 'Ready on http://localhost:5173']);

    const handleRun = () => {
        setIsRunning(true);
        setConsoleLogs(prev => [...prev, '> Building...', '> Optimization complete']);
        setTimeout(() => {
            setIsRunning(false);
            setConsoleLogs(prev => [...prev, '> Done in 1.45s']);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] -m-6 bg-dark-bg">
            {/* Editor Toolbar */}
            <div className="h-12 border-b border-dark-border flex items-center justify-between px-4 bg-dark-bg">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                        &larr; Back
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-500/20 text-blue-500 rounded flex items-center justify-center text-xs font-bold">R</div>
                        <div>
                            <h2 className="text-sm font-semibold text-gray-200">my-awesome-project</h2>
                            <p className="text-[10px] text-gray-500">Public • Saved</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleRun}
                        disabled={isRunning}
                        className={`flex items-center gap-2 px-6 py-1.5 rounded-md text-sm font-medium transition-colors shadow-lg shadow-green-900/20 ${isRunning ? 'bg-gray-600 cursor-not-allowed' : 'bg-green-600 hover:bg-green-500 text-white'}`}
                    >
                        {isRunning ? <RotateCw size={14} className="animate-spin" /> : <Play size={14} fill="currentColor" />}
                        <span>{isRunning ? 'Running...' : 'Run'}</span>
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-dark-card">
                        <Settings size={18} />
                    </button>
                </div>
            </div>

            {/* Main Workspace */}
            <div className="flex-1 flex overflow-hidden">
                {/* File Explorer */}
                <div className="w-56 border-r border-dark-border flex flex-col bg-dark-sidebar/50">
                    <div className="p-3 text-xs font-semibold text-gray-500 uppercase tracking-wider flex justify-between items-center">
                        <span>Files</span>
                        <MoreHorizontal size={14} />
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <FileTreeItem name="src" type="folder" />
                        <FileTreeItem name="App.jsx" type="file" indent={1} active={activeFile === 'App.jsx'} onClick={() => setActiveFile('App.jsx')} />
                        <FileTreeItem name="main.jsx" type="file" indent={1} active={activeFile === 'main.jsx'} onClick={() => setActiveFile('main.jsx')} />
                        <FileTreeItem name="index.css" type="file" indent={1} active={activeFile === 'index.css'} onClick={() => setActiveFile('index.css')} />
                        <FileTreeItem name="components" type="folder" indent={1} />
                        <FileTreeItem name="package.json" type="file" active={activeFile === 'package.json'} onClick={() => setActiveFile('package.json')} />
                        <FileTreeItem name="vite.config.js" type="file" active={activeFile === 'vite.config.js'} onClick={() => setActiveFile('vite.config.js')} />
                    </div>
                </div>

                {/* Code Editor Area */}
                <div className="flex-1 flex flex-col border-r border-dark-border bg-[#1e1e1e]">
                    {/* Tabs */}
                    <div className="flex border-b border-dark-border bg-dark-bg">
                        <div className={`flex items-center gap-2 px-4 py-2 border-t-2 text-sm cursor-pointer ${activeFile === 'App.jsx' ? 'bg-[#1e1e1e] border-orange-500 text-gray-200' : 'border-transparent text-gray-400 hover:bg-dark-card'}`} onClick={() => setActiveFile('App.jsx')}>
                            <File size={14} className="text-blue-400" />
                            <span>App.jsx</span>
                            <button className="hover:bg-gray-700 rounded p-0.5 ml-2"><X size={12} /></button>
                        </div>
                        <div className={`flex items-center gap-2 px-4 py-2 border-t-2 text-sm cursor-pointer ${activeFile === 'index.css' ? 'bg-[#1e1e1e] border-orange-500 text-gray-200' : 'border-transparent text-gray-400 hover:bg-dark-card'}`} onClick={() => setActiveFile('index.css')}>
                            <File size={14} className="text-yellow-400" />
                            <span>index.css</span>
                            <button className="hover:bg-gray-700 rounded p-0.5 ml-2"><X size={12} /></button>
                        </div>
                    </div>

                    {/* Code Content (Mock) */}
                    <div className="flex-1 p-4 font-mono text-sm overflow-y-auto text-gray-300">
                        {activeFile === 'App.jsx' ? (
                            <>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">1</div>
                                    <div className="flex-1"><span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">2</div>
                                    <div className="flex-1"></div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">3</div>
                                    <div className="flex-1"><span className="text-purple-400">function</span> <span className="text-blue-400">App</span>() {'{'}</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">4</div>
                                    <div className="flex-1 pl-4"><span className="text-purple-400">return</span> (</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">5</div>
                                    <div className="flex-1 pl-8">&lt;<span className="text-red-400">div</span> <span className="text-orange-400">className</span>=<span className="text-green-400">"App"</span>&gt;</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">6</div>
                                    <div className="flex-1 pl-12">&lt;<span className="text-red-400">h1</span>&gt;Hello World&lt;/<span className="text-red-400">h1</span>&gt;</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">7</div>
                                    <div className="flex-1 pl-8">&lt;/<span className="text-red-400">div</span>&gt;</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">8</div>
                                    <div className="flex-1 pl-4">);</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">9</div>
                                    <div className="flex-1">{'}'}</div>
                                </div>
                            </>
                        ) : activeFile === 'index.css' ? (
                            <>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">1</div>
                                    <div className="flex-1"><span className="text-purple-400">@tailwind</span> base;</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">2</div>
                                    <div className="flex-1"><span className="text-purple-400">@tailwind</span> components;</div>
                                </div>
                                <div className="flex">
                                    <div className="w-8 text-right pr-4 text-gray-600 select-none">3</div>
                                    <div className="flex-1"><span className="text-purple-400">@tailwind</span> utilities;</div>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                File content for {activeFile} not loaded in demo.
                            </div>
                        )}
                    </div>
                </div>

                {/* Preview / Console Pane */}
                <div className="w-80 flex flex-col bg-dark-bg">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-dark-border">
                        <span className="text-xs font-semibold text-gray-400 uppercase">Webview</span>
                        <div className="flex gap-2">
                            <RotateCw size={14} className="text-gray-500 hover:text-white cursor-pointer" />
                            <Layout size={14} className="text-gray-500 hover:text-white cursor-pointer" />
                        </div>
                    </div>
                    <div className="flex-1 bg-white p-4">
                        <h1 className="text-2xl font-bold text-black mb-4">Hello World</h1>
                        <p className="text-gray-700">This is a live preview of your application.</p>
                        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">Click Me</button>
                    </div>

                    {/* Shell/Console */}
                    <div className="h-40 border-t border-dark-border bg-dark-card p-2 font-mono text-xs overflow-y-auto">
                        <div className="flex gap-4 border-b border-dark-border/50 pb-1 mb-2">
                            <span className="text-orange-500 border-b border-orange-500 pb-1">Shell</span>
                            <span className="text-gray-500 cursor-pointer hover:text-gray-300">Console</span>
                        </div>
                        <div className="text-gray-400 space-y-1">
                            {consoleLogs.map((log, i) => (
                                <p key={i} className={log.includes('Ready') ? 'text-green-500' : ''}>{log}</p>
                            ))}
                            <p className="animate-pulse">_</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Editor;
