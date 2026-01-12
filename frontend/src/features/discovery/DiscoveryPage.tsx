import { useState } from 'react';
import { PlaceSearch } from './components/PlaceSearch';
import { PlaceList } from './components/PlaceList';
import { Place } from '@/types';

// Mock Data
const MOCK_PLACES: Place[] = [
    { id: '1', name: 'Eiffel Tower', category: 'Landmark', rating: 4.8, lat: 48.8584, lng: 2.2945, address: 'Champ de Mars, 5 Av. Anatole France, 75007 Paris' },
    { id: '2', name: 'Louvre Museum', category: 'Museum', rating: 4.7, lat: 48.8606, lng: 2.3376, address: 'Musée du Louvre, 75001 Paris' },
    { id: '3', name: 'Arc de Triomphe', category: 'Landmark', rating: 4.6, lat: 48.8738, lng: 2.2950, address: 'Place Charles de Gaulle, 75008 Paris' },
];

export function DiscoveryPage() {
    const [results, setResults] = useState<Place[]>(MOCK_PLACES);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (query: string) => {
        if (!query.trim()) return;

        setLoading(true);
        try {
            const response = await fetch(`/api/places/search?query=${encodeURIComponent(query)}`);
            if (!response.ok) {
                throw new Error('Failed to search places');
            }
            const data = await response.json();
            setResults(data);
        } catch (error) {
            console.error('Search error:', error);
            // In a real app, I'd show a toast notification here
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col p-6 space-y-6">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Discover Places</h1>
                <p className="text-muted-foreground">Find the best spots for your next adventure.</p>
            </div>

            <PlaceSearch onSearch={handleSearch} />

            <div className="flex-1 overflow-auto">
                <PlaceList places={results} isLoading={loading} />
            </div>
        </div>
    );
}
