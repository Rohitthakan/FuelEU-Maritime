import { RouteRepository } from '../../core/ports/RouteRepository';
import { Route } from '../../core/domain/Route';
import { db } from '../../infrastructure/db';

export class PostgresRouteRepository implements RouteRepository {
    async getAll(): Promise<Route[]> {
        const res = await db.query('SELECT * FROM routes');
        return res.rows.map(this.mapRowToRoute);
    }

    async getById(id: string): Promise<Route | null> {
        const res = await db.query('SELECT * FROM routes WHERE route_id = $1', [id]);
        if (res.rows.length === 0) return null;
        return this.mapRowToRoute(res.rows[0]);
    }

    async setBaseline(routeId: string): Promise<void> {
        await db.query('UPDATE routes SET is_baseline = FALSE'); // Reset others
        await db.query('UPDATE routes SET is_baseline = TRUE WHERE route_id = $1', [routeId]);
    }

    async getBaseline(): Promise<Route | null> {
        const res = await db.query('SELECT * FROM routes WHERE is_baseline = TRUE');
        if (res.rows.length === 0) return null;
        return this.mapRowToRoute(res.rows[0]);
    }

    private mapRowToRoute(row: any): Route {
        return {
            id: row.id.toString(),
            routeId: row.route_id,
            vesselType: row.vessel_type,
            fuelType: row.fuel_type,
            year: row.year,
            ghgIntensity: row.ghg_intensity,
            fuelConsumption: row.fuel_consumption,
            distance: row.distance,
            totalEmissions: row.total_emissions,
            isBaseline: row.is_baseline
        };
    }
}
