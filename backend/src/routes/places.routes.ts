import { Router } from 'express';
import { searchPlaces } from '../controllers/places.controller';

const router = Router();

router.get('/search', searchPlaces);

export default router;
