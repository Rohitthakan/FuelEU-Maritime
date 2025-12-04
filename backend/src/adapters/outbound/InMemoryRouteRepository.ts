import { Route } from '../../core/domain/Route';
import { RouteRepository } from '../../core/ports/RouteRepository';

export class InMemoryRouteRepository implements RouteRepository {
    private routes: Route[] = [
        { id: '1', routeId: 'R001', vesselType: 'Container', fuelType: 'HFO', year: 2024, ghgIntensity: 91.0, fuelConsumption: 5000, distance: 12000, totalEmissions: 4500, isBaseline: false },
        { id: '2', routeId: 'R002', vesselType: 'BulkCarrier', fuelType: 'LNG', year: 2024, ghgIntensity: 88.0, fuelConsumption: 4800, distance: 11500, totalEmissions: 4200, isBaseline: false },
        { id: '3', routeId: 'R003', vesselType: 'Tanker', fuelType: 'MGO', year: 2024, ghgIntensity: 93.5, fuelConsumption: 5100, distance: 12500, totalEmissions: 4700, isBaseline: false },
        { id: '4', routeId: 'R004', vesselType: 'RoRo', fuelType: 'HFO', year: 2025, ghgIntensity: 89.2, fuelConsumption: 4900, distance: 11800, totalEmissions: 4300, isBaseline: false },
        { id: '5', routeId: 'R005', vesselType: 'Container', fuelType: 'LNG', year: 2025, ghgIntensity: 90.5, fuelConsumption: 4950, distance: 11900, totalEmissions: 4400, isBaseline: false }
    ];

    async getAll(): Promise<Route[]> {
        return this.routes;
    }

    async getById(id: string): Promise<Route | null> {
        return this.routes.find(r => r.routeId === id) || null;
    }

    async setBaseline(id: string): Promise<void> {
        this.routes.forEach(r => r.isBaseline = (r.routeId === id));
    }

    async getBaseline(): Promise<Route | null> {
        return this.routes.find(r => r.isBaseline) || null;
    }
}
