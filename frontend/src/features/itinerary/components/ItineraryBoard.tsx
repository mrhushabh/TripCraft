import { useState } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    DragStartEvent,
    DragEndEvent,
    DragOverEvent
} from '@dnd-kit/core';
import {
    arrayMove,
    sortableKeyboardCoordinates
} from '@dnd-kit/sortable';
import { ItineraryDay } from './ItineraryDay';
import { Place } from '@/types';
import { Card } from '@/components/ui/card';

// Mock Data Structure
interface ItineraryState {
    unassigned: Place[];
    days: Record<string, Place[]>; // 'day-1': [Place, Place]
}

const MOCK_ITINERARY: ItineraryState = {
    unassigned: [
        { id: '101', name: 'Le Marais', category: 'District', lat: 48.85, lng: 2.35 },
        { id: '102', name: 'Seine Cruise', category: 'Activity', lat: 48.86, lng: 2.32 }
    ],
    days: {
        'day-1': [{ id: '1', name: 'Eiffel Tower', category: 'Landmark', lat: 48.85, lng: 2.29 }],
        'day-2': [{ id: '2', name: 'Louvre Museum', category: 'Museum', lat: 48.86, lng: 2.33 }],
        'day-3': []
    }
};

export function ItineraryBoard() {
    const [items, setItems] = useState<ItineraryState>(MOCK_ITINERARY);
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const findContainer = (id: string) => {
        if (id in items.days) return id;
        if (items.unassigned.find(p => p.id === id)) return 'unassigned';

        const days = Object.keys(items.days);
        for (const day of days) {
            if (items.days[day].find(p => p.id === id)) return day;
        }
        return undefined;
    };

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: DragOverEvent) => {
        // Simplified: We don't implement live visual reordering across containers in this step
        // just to pass the build and keep it simple.
        // In a full implementation, we would use setStates here.
        const { active, over } = event;
        if (!over) return;
        if (active.id === over.id) return;
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over) {
            setActiveId(null);
            return;
        }

        const activeContainer = findContainer(active.id as string);
        const overContainer = findContainer(over.id as string);

        if (
            activeContainer &&
            overContainer &&
            activeContainer === overContainer
        ) {
            const activeItems = activeContainer === 'unassigned' ? items.unassigned : items.days[activeContainer];
            const activeIndex = activeItems.findIndex(i => i.id === active.id);
            const overIndex = activeItems.findIndex(i => i.id === over.id);

            if (activeIndex !== overIndex) {
                setItems((prevItems) => {
                    if (activeContainer === 'unassigned') {
                        return { ...prevItems, unassigned: arrayMove(prevItems.unassigned, activeIndex, overIndex) };
                    }
                    return {
                        ...prevItems,
                        days: {
                            ...prevItems.days,
                            [activeContainer]: arrayMove(prevItems.days[activeContainer], activeIndex, overIndex)
                        }
                    };
                });
            }
        }
        // TODO: Handle cross-container moves (omitted for brevity in this task phase)
        setActiveId(null);
    };

    // Find the active place object for DragOverlay
    const activePlace = activeId ? (
        items.unassigned.find(p => p.id === activeId) ||
        Object.values(items.days).flat().find(p => p.id === activeId)
    ) : null;

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
        >
            <div className="flex h-full gap-6 p-6 overflow-x-auto bg-slate-50">
                <div className="w-80 flex-shrink-0">
                    <ItineraryDay
                        id="unassigned"
                        title="Saved Places"
                        items={items.unassigned}
                    />
                </div>

                {Object.keys(items.days).map((dayId) => (
                    <div key={dayId} className="w-80 flex-shrink-0">
                        <ItineraryDay
                            id={dayId}
                            title={dayId.replace('-', ' ').toUpperCase()}
                            items={items.days[dayId]}
                        />
                    </div>
                ))}
            </div>
            <DragOverlay>
                {activePlace ? (
                    <Card className="p-3 bg-white shadow-xl rotate-3 cursor-grabbing opacity-90">
                        <h4 className="text-sm font-medium leading-none">{activePlace.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{activePlace.category}</p>
                    </Card>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
}
