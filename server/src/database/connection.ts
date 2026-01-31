import mongoose from 'mongoose';
import logger from '../config/logger';

export const connectDB = async () => {
    try {
        // In a real app, this would be in .env
        const mongoURI = 'mongodb+srv://admin:harshit2026@cluster0.mp8rj.mongodb.net/assignment';
        await mongoose.connect(mongoURI);
        logger.info('MongoDB Connected...');
    } catch (err: any) {
        logger.error('MongoDB connection error: ' + err.message);
        process.exit(1);
    }
};
