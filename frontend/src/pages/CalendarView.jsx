import React, { useEffect, useState } from 'react';
import { FiCalendar, FiClock, FiCheckCircle } from 'react-icons/fi';
import { contentAPI } from '../services/api';
import { format, parseISO } from 'date-fns';

export const CalendarView = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        contentAPI.getPosts().then(data => {
            setPosts(data.sort((a,b) => new Date(a.scheduledTime) - new Date(b.scheduledTime)));
            setLoading(false);
        });
    }, []);

    const getStatusIcon = (status) => {
        switch(status) {
            case 'published': return <FiCheckCircle className="text-accent" />;
            case 'scheduled': return <FiClock className="text-secondary" />;
            default: return <FiCalendar className="text-gray-500" />;
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-20">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Content Calendar</h1>
                <p className="text-gray-400">Manage and oversee your upcoming scheduled content.</p>
            </div>

            {loading ? (
                <div className="text-center text-gray-500 py-20 animate-pulse">Loading schedule...</div>
            ) : (
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-[39px] top-4 bottom-0 w-0.5 bg-gray-800"></div>

                    <div className="space-y-6">
                        {posts.map((post) => (
                            <div key={post.id} className="relative flex items-start gap-6 group">
                                {/* Timeline Dot */}
                                <div className={`relative z-10 w-20 h-20 rounded-2xl flex flex-col items-center justify-center shrink-0 border border-gray-800 shadow-xl ${post.status === 'published' ? 'bg-surface/50' : 'bg-surface'}`}>
                                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                                        {post.scheduledTime ? format(parseISO(post.scheduledTime), 'MMM') : 'TBD'}
                                    </span>
                                    <span className="text-2xl font-bold text-white leading-none mt-1">
                                        {post.scheduledTime ? format(parseISO(post.scheduledTime), 'dd') : '-'}
                                    </span>
                                </div>

                                {/* Content Card */}
                                <div className="flex-1 bg-surface rounded-2xl border border-gray-800 p-6 transition-colors hover:border-gray-700 shadow-lg">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="px-3 py-1 bg-gray-800 rounded-full text-xs font-medium text-gray-300">
                                                    {post.platform}
                                                </span>
                                                <div className="flex items-center gap-1.5 text-xs font-medium capitalize px-3 py-1 bg-gray-900 rounded-full border border-gray-800">
                                                    {getStatusIcon(post.status)}
                                                    <span className={post.status === 'published' ? 'text-accent' : post.status === 'scheduled' ? 'text-secondary' : 'text-gray-400'}>
                                                        {post.status}
                                                    </span>
                                                </div>
                                            </div>
                                            <h3 className="text-lg font-bold text-white">{post.topic || 'Untitled Post'}</h3>
                                        </div>
                                        <div className="text-sm text-gray-500 font-medium">
                                            {post.scheduledTime ? format(parseISO(post.scheduledTime), 'h:mm a') : 'No time set'}
                                        </div>
                                    </div>
                                    
                                    {post.caption && (
                                        <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed mb-4">
                                            {post.caption}
                                        </p>
                                    )}

                                    <div className="flex gap-2">
                                        <button className="text-xs font-medium px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">Edit</button>
                                        {post.status !== 'published' && (
                                            <button className="text-xs font-medium px-4 py-2 border border-gray-800 hover:border-red-500/50 hover:text-red-400 text-gray-400 rounded-lg transition-colors">Cancel</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {posts.length === 0 && (
                            <div className="text-center text-gray-500 py-20 bg-surface rounded-2xl border border-gray-800 border-dashed">
                                No scheduled posts found. Try generating some content!
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
