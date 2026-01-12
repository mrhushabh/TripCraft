export interface Place {
    id: string;
    name: string;
    category: string;
    rating?: number;
    lat: number;
    lng: number;
    address?: string;
}

export interface Trip {
    id: string;
    name: string;
    startDate: string; // ISO date
    endDate: string;
    budget: number;
}
