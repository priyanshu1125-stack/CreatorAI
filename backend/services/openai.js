import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

let openai;
let isMockMode = false;

if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    console.log("OpenAI initialized successfully.");
} else {
    console.warn("OPENAI_API_KEY not found. Running AI Agents in MOCK mode.");
    isMockMode = true;
}

export const getOpenAI = () => openai;
export const getIsMockMode = () => isMockMode;
