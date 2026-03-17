import { getOpenAI, getIsMockMode } from '../services/openai.js';

export const ImagePromptAgent = async ({ postIdea }) => {
    if (getIsMockMode()) {
        return {
            imagePrompt: `A vibrant, high-quality photograph illustrating the concept of: ${postIdea}`
        };
    }

    const openai = getOpenAI();

    const prompt = `
        You are an expert AI image prompt engineer. 
        Given the following social media post concept:
        "${postIdea}"

        Create a highly detailed, descriptive image generation prompt suitable for DALL-E 3.
        The image should be visually striking, high-quality, and perfect for social media engagement.

        Respond ONLY with a JSON object in this format:
        {
            "imagePrompt": "the extremely detailed image prompt text here"
        }
    `;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
            temperature: 0.6,
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("ImagePromptAgent Error:", error);
        throw new Error("Failed to generate image prompt.");
    }
};
