import { ContentAgent } from '../agents/ContentAgent.js';
import { HashtagAgent } from '../agents/HashtagAgent.js';
import { ImagePromptAgent } from '../agents/ImagePromptAgent.js';
import { ImageGenerationAgent } from '../agents/ImageGenerationAgent.js';

export const generateContentWorkflow = async (req, res) => {
    try {
        const { topic, platform, tone, postType } = req.body;

        if (!topic || !platform || !tone || !postType) {
            return res.status(400).json({ error: "Missing required fields (topic, platform, tone, postType)" });
        }

        console.log(`[🚀 Workflow Started] Topic: ${topic} | Platform: ${platform}`);

        // Step 1: Generate Core Content
        console.log(`[1/4] Running ContentAgent...`);
        const contentOutput = await ContentAgent({ topic, platform, tone, postType });

        // Step 2: Generate Hashtags based on caption
        console.log(`[2/4] Running HashtagAgent...`);
        const hashtagOutput = await HashtagAgent({ topic, platform, caption: contentOutput.caption });

        // Step 3: Create an Image Prompt based on the idea
        console.log(`[3/4] Running ImagePromptAgent...`);
        const promptOutput = await ImagePromptAgent({ postIdea: contentOutput.postIdea });

        // Step 4: Generate the actual Image
        console.log(`[4/4] Running ImageGenerationAgent...`);
        const imageOutput = await ImageGenerationAgent({ imagePrompt: promptOutput.imagePrompt });

        // Final payload
        const finalResult = {
            ...contentOutput,
            ...hashtagOutput,
            ...imageOutput, // includes imageUrl
        };

        console.log(`[✅ Workflow Completed] Content generated successfully.`);
        res.status(200).json(finalResult);

    } catch (error) {
        console.error("Workflow Error:", error);
        res.status(500).json({ error: error.message || "An error occurred during content generation." });
    }
};
