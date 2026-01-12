import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Place } from '@/types';
import { Card } from '@/components/ui/card';
import { GripVertical } from 'lucide-react';

interface ItineraryItemProps {
    place: Place;
}

export function ItineraryItem({ place }: ItineraryItemProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: place.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <Card
            ref={setNodeRef}
            style={style}
            className="p-3 bg-white hover:border-primary/50 group cursor-default relative touch-none"
        >
            <div className="flex items-center gap-3">
                <div {...attributes} {...listeners} className="cursor-grab text-muted-foreground hover:text-foreground">
                    <GripVertical className="w-4 h-4" />
                </div>
                <div>
                    <h4 className="text-sm font-medium leading-none">{place.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{place.category}</p>
                </div>
            </div>
        </Card>
    );
}
