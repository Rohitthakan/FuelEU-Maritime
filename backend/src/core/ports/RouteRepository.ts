import { Route } from '../domain/Route';

export interface RouteRepository {
    getAll(): Promise<Route[]>;
    getById(id: string): Promise<Route | null>;
    setBaseline(routeId: string): Promise<void>;
    getBaseline(): Promise<Route | null>;
}
