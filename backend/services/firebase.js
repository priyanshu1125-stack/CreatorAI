import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

let db;
let mockMode = false;

try {
    // If a service account is provided via env var path, initialize admin SDK
    if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
        // dynamic import of the json file
        const serviceAccount = await import(process.env.FIREBASE_SERVICE_ACCOUNT_PATH, { assert: { type: 'json' } });
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount.default)
        });
        db = admin.firestore();
        console.log("Firebase Admin Initialized successfully.");
    } else {
        console.warn("FIREBASE_SERVICE_ACCOUNT_PATH not set. Running database in MOCK mode.");
        mockMode = true;
    }
} catch (error) {
    console.error("Failed to initialize Firebase Admin:", error.message);
    console.warn("Falling back to MOCK mode.");
    mockMode = true;
}

// In-memory mock DB for when credentials aren't provided
const mockPosts = [];

export const getFirestore = () => {
    if (mockMode) {
        return {
            collection: (colName) => ({
                add: async (data) => {
                    const id = Date.now().toString();
                    mockPosts.push({ id, ...data });
                    return { id };
                },
                doc: (id) => ({
                    get: async () => {
                        const post = mockPosts.find(p => p.id === id);
                        return { exists: !!post, data: () => post };
                    },
                    set: async (data, options) => {
                        const index = mockPosts.findIndex(p => p.id === id);
                        if (index >= 0) {
                            if(options?.merge) mockPosts[index] = { ...mockPosts[index], ...data };
                            else mockPosts[index] = { id, ...data };
                        } else {
                            mockPosts.push({ id, ...data });
                        }
                        return true;
                    },
                    update: async (data) => {
                         const index = mockPosts.findIndex(p => p.id === id);
                         if(index >= 0) mockPosts[index] = { ...mockPosts[index], ...data };
                         return true;
                    },
                    delete: async () => {
                        const index = mockPosts.findIndex(p => p.id === id);
                        if(index >= 0) mockPosts.splice(index, 1);
                        return true;
                    }
                }),
                get: async () => {
                   return {
                       docs: [...mockPosts].map(data => ({ id: data.id, data: () => data }))
                   };
                },
                where: function(field, operator, value) {
                     // Very naive mock implementation of where
                     return {
                          get: async () => {
                             const filtered = mockPosts.filter(p => {
                                 if (operator === '==') return p[field] === value;
                                 if (operator === '<=') return p[field] <= value;
                                 return false;
                             });
                             return {
                                 docs: filtered.map(data => ({ id: data.id, data: () => data }))
                             }
                          }
                     }
                }
            })
        }
    }
    return db;
}

export const isMockMode = () => mockMode;
