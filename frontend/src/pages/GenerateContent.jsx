import React, { useState } from 'react';
import { FiZap, FiLoader, FiCheck, FiCopy, FiDownload, FiCalendar, FiUploadCloud } from 'react-icons/fi';
import { contentAPI } from '../services/api';

export const GenerateContent = () => {
    const [step, setStep] = useState(1); // 1 = form, 2 = generating, 3 = generated
    const [formData, setFormData] = useState({
        topic: '',
        platform: 'LinkedIn',
        tone: 'Professional',
        postType: 'Text post'
    });
    
    const [generatedData, setGeneratedData] = useState(null);
    const [copied, setCopied] = useState(false);
    const [saving, setSaving] = useState(false);

    const handleGenerate = async (e) => {
        e.preventDefault();
        if(!formData.topic) return;
        
        setStep(2); // Start loading state
        try {
            const result = await contentAPI.generate(formData);
            setGeneratedData({ ...formData, ...result });
            setStep(3);
        } catch (error) {
            alert("Error generating content");
            setStep(1);
        }
    };

    const handleCopy = () => {
        if(!generatedData) return;
        const textToCopy = `${generatedData.caption}\n\n${generatedData.hashtags.join(' ')}`;
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSave = async (status = 'draft') => {
        setSaving(true);
        // Usually, a date picker would set `scheduledTime`. 
        // For this demo, scheduling defaults to +1 day if status is 'scheduled'
        const scheduledTime = status === 'scheduled' 
            ? new Date(Date.now() + 86400000).toISOString() 
            : null;

        await contentAPI.savePost({
             ...generatedData,
             status,
             scheduledTime
        });
        setSaving(false);
        alert(`Post saved as ${status}!`);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Generate Content</h1>
                <p className="text-gray-400">Let our AI agents craft the perfect social media post for you.</p>
            </div>

            {step === 1 && (
                <div className="bg-surface rounded-2xl border border-gray-800 p-8 shadow-xl">
                    <form onSubmit={handleGenerate} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Topic or Niche</label>
                            <input 
                                type="text" 
                                required
                                value={formData.topic}
                                onChange={e => setFormData({...formData, topic: e.target.value})}
                                placeholder="e.g. The impact of Artificial Intelligence on software development"
                                className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Platform</label>
                                <select 
                                    value={formData.platform}
                                    onChange={e => setFormData({...formData, platform: e.target.value})}
                                    className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                                >
                                    <option>LinkedIn</option>
                                    <option>Twitter</option>
                                    <option>Instagram</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Tone</label>
                                <select 
                                    value={formData.tone}
                                    onChange={e => setFormData({...formData, tone: e.target.value})}
                                    className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                                >
                                    <option>Professional</option>
                                    <option>Viral</option>
                                    <option>Informative</option>
                                    <option>Funny</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Post Type</label>
                                <select 
                                    value={formData.postType}
                                    onChange={e => setFormData({...formData, postType: e.target.value})}
                                    className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                                >
                                    <option>Text post</option>
                                    <option>Carousel Concept</option>
                                    <option>Thread</option>
                                </select>
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                        >
                            <FiZap className="text-xl" />
                            Generate Magic
                        </button>
                    </form>
                </div>
            )}

            {step === 2 && (
                <div className="bg-surface rounded-2xl border border-gray-800 p-16 flex flex-col items-center justify-center space-y-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
                    <FiLoader className="text-5xl text-primary animate-spin z-10" />
                    <div className="text-center z-10">
                        <h3 className="text-xl font-bold text-white mb-2">Agents are working...</h3>
                        <p className="text-gray-400">Crafting content, analyzing hashtags, and generating visual prompts.</p>
                    </div>
                </div>
            )}

            {step === 3 && generatedData && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Visual Preview */}
                    <div className="bg-surface rounded-2xl border border-gray-800 overflow-hidden shadow-xl sticky top-24">
                        {generatedData.imageUrl && (
                            <div className="aspect-square bg-gray-900 relative group">
                                <img src={generatedData.imageUrl} alt="Generated UI" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm gap-4">
                                    <button className="bg-white text-black px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-200">
                                        <FiDownload /> Download
                                    </button>
                                </div>
                            </div>
                        )}
                        <div className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold">C</div>
                                <div>
                                    <p className="font-bold text-white text-sm">CreatorAI User</p>
                                    <p className="text-xs text-gray-500">Just now • {generatedData.platform}</p>
                                </div>
                            </div>
                            <p className="text-gray-300 font-medium mb-2">{generatedData.hook}</p>
                            <p className="text-gray-400 whitespace-pre-wrap text-sm mb-4 leading-relaxed">{generatedData.caption}</p>
                            <p className="text-primary text-sm font-medium">{generatedData.hashtags.join(' ')}</p>
                        </div>
                    </div>

                    {/* Editor & Actions */}
                    <div className="space-y-6">
                        <div className="bg-surface rounded-2xl border border-gray-800 p-6 shadow-xl">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-white">Generated Content</h3>
                                <button onClick={handleCopy} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
                                    {copied ? <FiCheck className="text-green-400" /> : <FiCopy />}
                                    {copied ? 'Copied' : 'Copy All'}
                                </button>
                            </div>
                            <textarea 
                                value={generatedData.caption}
                                onChange={(e) => setGeneratedData({...generatedData, caption: e.target.value})}
                                className="w-full h-64 bg-background border border-gray-700 rounded-xl p-4 text-gray-300 focus:outline-none focus:border-primary resize-none text-sm leading-relaxed"
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={() => handleSave('scheduled')}
                                disabled={saving}
                                className="w-full bg-primary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50"
                            >
                                <FiCalendar className="text-xl" />
                                {saving ? 'Saving...' : 'Schedule for Tomorrow'}
                            </button>
                            <button 
                                onClick={() => handleSave('draft')}
                                disabled={saving}
                                className="w-full bg-transparent border border-gray-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-surface transition-colors disabled:opacity-50"
                            >
                                <FiUploadCloud className="text-xl" />
                                Save as Draft
                            </button>
                            <button 
                                onClick={() => setStep(1)}
                                className="w-full text-gray-500 font-medium py-3 hover:text-white transition-colors text-sm"
                            >
                                Start Over
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
