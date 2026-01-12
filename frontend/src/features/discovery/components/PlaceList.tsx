import { Place } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MapPin, Star, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PlaceListProps {
    places: Place[];
    isLoading: boolean;
}

export function PlaceList({ places, isLoading }: PlaceListProps) {
    if (isLoading) {
        return <div className="p-4 text-center text-muted-foreground">Loading places...</div>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {places.map((place) => (
                <Card key={place.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-lg">{place.name}</CardTitle>
                                <CardDescription className="flex items-center gap-1 mt-1">
                                    <span className="bg-secondary px-2 py-0.5 rounded-full text-xs font-medium text-secondary-foreground">
                                        {place.category}
                                    </span>
                                    <span className="flex items-center text-xs text-yellow-600 font-medium">
                                        <Star className="w-3 h-3 fill-current mr-1" />
                                        {place.rating}
                                    </span>
                                </CardDescription>
                            </div>
                            <Button size="icon" variant="ghost" title="Add to Itinerary">
                                <Plus className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{place.address}</span>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
