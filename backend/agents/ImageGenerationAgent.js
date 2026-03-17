import { getOpenAI, getIsMockMode } from '../services/openai.js';

export const ImageGenerationAgent = async ({ imagePrompt }) => {
    if (getIsMockMode()) {
        return {
            imageUrl: `https://via.placeholder.com/1024x1024.png?text=Mock+Generated+Image+For+${encodeURIComponent(imagePrompt.substring(0, 15))}`
        };
    }

    const openai = getOpenAI();

    try {
        const response = await openai.images.generate({
            model: "dall-e-3",
            prompt: imagePrompt,
            n: 1,
            size: "1024x1024",
        });

        return {
            imageUrl: response.data[0].url
        };
    } catch (error) {
        console.error("ImageGenerationAgent Error:", error);
        throw new Error("Failed to generate image.");
    }
};
