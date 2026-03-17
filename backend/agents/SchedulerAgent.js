import cron from 'node-cron';
import { getFirestore } from '../services/firebase.js';

// The agent runs every minute to see if any 'scheduled' posts have passed their scheduledTime
cron.schedule('* * * * *', async () => {
    console.log(`[Scheduler Agent] Checking for scheduled posts to publish... [${new Date().toISOString()}]`);
    
    try {
        const db = getFirestore();
        const now = new Date().toISOString();

        // fetch posts where status is 'scheduled'
        // Mock query logic or real Firestore query
        let snapshot;
        try {
            // Note: In Firestore you'd typically need a composite index for this query depending on implementation.
            snapshot = await db.collection('posts')
                .where('status', '==', 'scheduled')
                .get();
        } catch (queryErr) {
             console.log("[Scheduler Agent] Mock or query limit hit. Proceeding with in-memory filter if needed.");
             // Fallback for MOCK db simplistic `where` that might fail or not exist fully
             snapshot = await db.collection('posts').get();
        }

        const docs = snapshot.docs || [];
        
        let publishedCount = 0;

        for (const doc of docs) {
            const data = doc.data();
            
            // If the post is scheduled, and its time has passed, "publish" it
            if (data.status === 'scheduled' && data.scheduledTime && data.scheduledTime <= now) {
                console.log(`[Scheduler Agent] Publishing post ID: ${doc.id}`);
                // In a real app, you would integrate with Facebook/Twitter/LinkedIn APIs here.
                
                await db.collection('posts').doc(doc.id).update({
                    status: 'published',
                    publishedAt: now
                });
                
                publishedCount++;
            }
        }

        if (publishedCount > 0) {
            console.log(`[Scheduler Agent] Successfully published ${publishedCount} posts.`);
        }

    } catch (error) {
        console.error("Scheduler Agent Error:", error);
    }
});

console.log("Scheduler Agent initialized. Cron job started.");
