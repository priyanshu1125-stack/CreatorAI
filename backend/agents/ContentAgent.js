import { getOpenAI, getIsMockMode } from '../services/openai.js';

export const ContentAgent = async ({ topic, platform, tone, postType }) => {
    if (getIsMockMode()) {
        return {
            postIdea: `Mock Idea for ${topic} on ${platform}`,
            caption: `Here is a fantastic mock caption about ${topic}! It's incredibly ${tone}. Are you ready to see this ${postType}?`,
            hook: `Stop what you're doing and read this about ${topic}!`,
            callToAction: `Comment below if you love ${topic}!`
        };
    }

    const openai = getOpenAI();

    const prompt = `
        You are a world-class social media strategist. 
        Create a highly engaging ${postType} for ${platform} about the topic: "${topic}".
        The tone should be: ${tone}.
        
        Respond ONLY with a JSON object in exactly this format:
        {
            "postIdea": "A brief 1-2 sentence summary of the post concept.",
            "caption": "The full body text of the post.",
            "hook": "A strong, attention-grabbing opening sentence.",
            "callToAction": "A compelling action for the user to take (e.g., 'comment below')."
        }
    `;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
            temperature: 0.7,
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("ContentAgent Error:", error);
        throw new Error("Failed to generate content.");
    }
};
