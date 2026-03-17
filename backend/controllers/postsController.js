import { getFirestore } from '../services/firebase.js';

export const createPost = async (req, res) => {
    try {
        const { topic, platform, tone, postIdea, caption, hashtags, hook, callToAction, imageUrl, scheduledTime, status } = req.body;
        // UserID should come from Auth middleware, hardcoded for now or passed from client
        const uid = req.body.uid || 'anonymous-user'; 
        
        const db = getFirestore();
        const postData = {
            uid,
            topic,
            platform,
            tone,
            postIdea,
            caption,
            hashtags,
            hook,
            callToAction,
            imageUrl,
            scheduledTime: scheduledTime || null, // ISO string or timestamp
            status: status || 'draft', // 'draft', 'scheduled', 'published'
            createdAt: new Date().toISOString()
        };

        const docRef = await db.collection('posts').add(postData);
        res.status(201).json({ id: docRef.id, ...postData });
    } catch (error) {
        console.error("Error creating post:", error);
        res.status(500).json({ error: "Failed to create post." });
    }
};

export const getPosts = async (req, res) => {
     try {
         const db = getFirestore();
         const snapshot = await db.collection('posts').get();
         
         const posts = snapshot.docs.map(doc => ({
             id: doc.id,
             ...doc.data()
         }));

         res.status(200).json(posts);
     } catch (error) {
         console.error("Error fetching posts:", error);
         res.status(500).json({ error: "Failed to fetch posts." });
     }
}

export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        const db = getFirestore();
        await db.collection('posts').doc(id).update(updateData);
        
        res.status(200).json({ success: true, message: "Post updated", id });
    } catch(error) {
        console.error("Error updating post:", error);
        res.status(500).json({ error: "Failed to update post." });
    }
}

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        
        const db = getFirestore();
        await db.collection('posts').doc(id).delete();
        
        res.status(200).json({ success: true, message: "Post deleted", id });
    } catch(error) {
        console.error("Error deleting post:", error);
        res.status(500).json({ error: "Failed to delete post." });
    }
}
