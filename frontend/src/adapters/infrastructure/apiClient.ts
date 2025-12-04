import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://localhost:3000',
});

export interface Route {
    id: string;
    routeId: string;
    vesselType: string;
    fuelType: string;
    year: number;
    ghgIntensity: number;
    fuelConsumption: number;
    distance: number;
    totalEmissions: number;
    isBaseline: boolean;
}

export interface ComplianceBalance {
    shipId: string;
    year: number;
    cb: number;
    bankedSurplus: number;
}

export interface PoolMember {
    shipId: string;
    cbBefore: number;
    cbAfter: number;
}

export interface Pool {
    id: string;
    year: number;
    members: PoolMember[];
    createdAt: string;
}
