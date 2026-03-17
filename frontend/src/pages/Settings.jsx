import React, { useState } from 'react';
import { FiSave, FiLink, FiKey, FiCheckCircle } from 'react-icons/fi';

export const Settings = () => {
    const [saved, setSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Settings</h1>
                <p className="text-gray-400">Configure your workspace and integrations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                
                {/* Navigation Menu Mock */}
                <div className="bg-surface rounded-2xl border border-gray-800 p-2 lg:sticky lg:top-24">
                    <button className="w-full text-left px-4 py-3 rounded-xl bg-primary/20 text-primary font-medium flex items-center gap-3">
                        <FiLink /> Integrations
                    </button>
                    <button className="w-full text-left px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800/50 hover:text-white transition-colors flex items-center gap-3">
                        <FiKey /> API Keys
                    </button>
                </div>

                {/* Content Area */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-surface rounded-2xl border border-gray-800 overflow-hidden shadow-lg">
                        <div className="p-6 border-b border-gray-800">
                            <h2 className="text-lg font-bold text-white">Social Integrations</h2>
                            <p className="text-sm text-gray-400 mt-1">Connect your accounts for auto-publishing.</p>
                        </div>
                        
                        <div className="p-6 space-y-4">
                            {['LinkedIn', 'Twitter', 'Instagram'].map(platform => (
                                <div key={platform} className="flex items-center justify-between p-4 bg-background border border-gray-800 rounded-xl hover:border-gray-700 transition-colors">
                                    <div className="font-medium text-gray-200">{platform}</div>
                                    <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors">
                                        Connect
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-surface rounded-2xl border border-gray-800 overflow-hidden shadow-lg">
                        <div className="p-6 border-b border-gray-800">
                            <h2 className="text-lg font-bold text-white">OpenAI Configuration</h2>
                            <p className="text-sm text-gray-400 mt-1">Provide your own key to remove mock mode limits.</p>
                        </div>
                        
                        <form onSubmit={handleSave} className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">API Key</label>
                                <input 
                                    type="password" 
                                    defaultValue="sk-mock-key-123456789"
                                    className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                />
                            </div>
                            
                            <div className="flex justify-end">
                                <button 
                                    type="submit"
                                    className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
                                >
                                    {saved ? <FiCheckCircle /> : <FiSave />}
                                    {saved ? 'Saved!' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};
