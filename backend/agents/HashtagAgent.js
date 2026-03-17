import { getOpenAI, getIsMockMode } from '../services/openai.js';

export const HashtagAgent = async ({ topic, platform, caption }) => {
    if (getIsMockMode()) {
        return {
            hashtags: [`#${topic.replace(/\s+/g, '')}`, `#MockHashtag`, `#${platform}`]
        };
    }

    const openai = getOpenAI();

    const prompt = `
        You are a social media growth expert.
        Given the following post caption for ${platform} about "${topic}":
        "${caption}"

        Generate exactly 5 highly relevant and trending hashtags that maximize reach.
        
        Respond ONLY with a JSON object in this format:
        {
            "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"]
        }
    `;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
            temperature: 0.5,
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("HashtagAgent Error:", error);
        throw new Error("Failed to generate hashtags.");
    }
};
