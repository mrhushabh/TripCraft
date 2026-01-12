import { Request, Response } from 'express';
import axios from 'axios';

interface GeoapifyPlace {
    properties: {
        place_id: string;
        name: string;
        category: string;
        formatted: string;
        lat: number;
        lon: number;
        address_line1?: string;
        address_line2?: string;
        categories: string[];
    };
}

interface GeocodeResponse {
    features: {
        properties: {
            lat: number;
            lon: number;
        };
    }[];
}

interface PlacesResponse {
    features: GeoapifyPlace[];
}

export const searchPlaces = async (req: Request, res: Response) => {
    try {
        const { query } = req.query;
        const apiKey = process.env.GEOAPIFY_API_KEY;

        if (!query) {
            res.status(400).json({ message: 'Query parameter is required' });
            return;
        }

        if (!apiKey) {
            console.error('GEOAPIFY_API_KEY is missing');
            res.status(500).json({ message: 'Server configuration error' });
            return;
        }

        // 1. Geocode the city/search term to get coordinates
        const geocodeUrl = `https://api.geoapify.com/v1/geocode/search`;
        const geocodeRes = await axios.get<GeocodeResponse>(geocodeUrl, {
            params: {
                text: query,
                apiKey: apiKey,
                limit: 1
            }
        });

        if (!geocodeRes.data.features || geocodeRes.data.features.length === 0) {
            res.json([]); // No location found
            return;
        }

        const location = geocodeRes.data.features[0].properties;
        const { lat, lon } = location;

        // 2. Search for places nearby (Tourist attractions, museums, etc.)
        // Categories: tourism, entertainment, catering.restaurant, commercial.shopping_mall
        const placesUrl = `https://api.geoapify.com/v2/places`;
        const placesRes = await axios.get<PlacesResponse>(placesUrl, {
            params: {
                categories: 'tourism.sights,entertainment.museum,commercial.shopping_mall',
                filter: `circle:${lon},${lat},10000`, // 10km radius
                limit: 20,
                apiKey: apiKey
            }
        });

        // 3. Map to our Place interface
        const places = placesRes.data.features.map((feature) => {
            const props = feature.properties;
            // Simplify category (take the last part of the first category, e.g., "entertainment.museum" -> "Museum")
            const mainCategory = props.categories && props.categories.length > 0
                ? props.categories[0].split('.').pop()
                : 'Place';
            const formattedCategory = mainCategory ? mainCategory.charAt(0).toUpperCase() + mainCategory.slice(1) : 'Place';

            return {
                id: props.place_id || Math.random().toString(),
                name: props.name || props.formatted.split(',')[0], // Fallback to formatted address part if name missing
                category: formattedCategory,
                rating: (4 + Math.random()).toFixed(1), // Mock rating
                lat: props.lat,
                lng: props.lon,
                address: props.formatted
            };
        });

        res.json(places);

    } catch (error) {
        console.error('Error searching places:', error);
        res.status(500).json({ message: 'Failed to search places' });
    }
};
