import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import generateRoutes from './routes/generate.js';
import postRoutes from './routes/posts.js';
import './agents/SchedulerAgent.js'; // initialize the cron job

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/generate', generateRoutes);
app.use('/api/posts', postRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`CreatorAI Backend running on port ${PORT}`);
});
