import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { ItineraryItem } from './ItineraryItem';
import { Place } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface ItineraryDayProps {
    id: string;
    title: string;
    items: Place[];
}

export function ItineraryDay({ id, title, items }: ItineraryDayProps) {
    const { setNodeRef } = useDroppable({
        id: id,
    });

    return (
        <Card className="h-full flex flex-col bg-slate-100/50">
            <CardHeader className="py-3 px-4 pb-2">
                <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-2">
                <SortableContext
                    id={id}
                    items={items.map(i => i.id)}
                    strategy={verticalListSortingStrategy}
                >
                    <div ref={setNodeRef} className="space-y-2 min-h-[100px]">
                        {items.map((place) => (
                            <ItineraryItem key={place.id} place={place} />
                        ))}
                    </div>
                </SortableContext>
            </CardContent>
        </Card>
    );
}
