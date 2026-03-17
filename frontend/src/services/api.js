import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
});

// Mock Data for frontend display when backend is down
const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const contentAPI = {
    generate: async (payload) => {
        try {
            const response = await api.post('/generate', payload);
            return response.data;
        } catch (error) {
            console.warn("Backend /generate failed. Returning mock data.");
            await delay(1500); // Simulate network
            return {
                postIdea: "5 reasons why AI will change Social Media forever.",
                caption: "🚀 The future is here! AI isn't just a trend, it's a fundamental shift in how creators connect with audiences. From automated scheduling to intelligent content generation, here are 5 reasons you need to adapt now. 👇",
                hashtags: ["#ArtificialIntelligence", "#CreatorEconomy", "#SocialMediaTips", "#TechTrends", "#FutureOfWork"],
                hook: "Are you still writing your posts from scratch? You're falling behind.",
                callToAction: "Drop a 🤖 in the comments if you're already using AI!",
                imageUrl: "https://via.placeholder.com/1024x1024/2b2b2b/00ffaa?text=AI+Social+Media+Future"
            };
        }
    },
    savePost: async (postData) => {
        try {
             const response = await api.post('/posts', postData);
             return response.data;
        } catch(error) {
             console.warn("Backend /posts failed. Mock save successful.");
             return { id: Date.now().toString(), ...postData };
        }
    },
    getPosts: async () => {
        try {
            const response = await api.get('/posts');
             return response.data;
        } catch (error) {
             console.warn("Backend GET /posts failed. Returning mock list.");
             return [
                 {
                     id: "1",
                     topic: "AI in 2026",
                     platform: "LinkedIn",
                     status: "published",
                     scheduledTime: new Date(Date.now() - 86400000).toISOString(),
                     caption: "AI is revolutionizing the workspace..."
                 },
                 {
                     id: "2",
                     topic: "Fitness Tips",
                     platform: "Instagram",
                     status: "scheduled",
                     scheduledTime: new Date(Date.now() + 86400000 * 2).toISOString(),
                     caption: "3 simple ways to improve your daily routine..."
                 }
             ]
        }
    }
}
