import { RouteRepository } from '../ports/RouteRepository';
import { Route } from '../domain/Route';

export class RouteService {
    constructor(private routeRepo: RouteRepository) { }

    async getAllRoutes(): Promise<Route[]> {
        return this.routeRepo.getAll();
    }

    async setBaseline(routeId: string): Promise<void> {
        await this.routeRepo.setBaseline(routeId);
    }

    async getComparison(): Promise<{ baseline: Route; others: Route[] }> {
        const baseline = await this.routeRepo.getBaseline();
        if (!baseline) {
            throw new Error('No baseline set');
        }
        const allRoutes = await this.routeRepo.getAll();
        const others = allRoutes.filter(r => r.id !== baseline.id);
        return { baseline, others };
    }
}
