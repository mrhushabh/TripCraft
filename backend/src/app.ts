import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
// export const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('Smart Travel Planner API is running');
});

import placesRoutes from './routes/places.routes';

// Routes
app.use('/api/places', placesRoutes);
// app.use('/api/auth', authRoutes);
// app.use('/api/trips', tripRoutes);

export default app;
