import { Request, Response } from 'express';
import { RouteService } from '../../core/application/RouteService';

export class RouteController {
    constructor(private routeService: RouteService) { }

    getAll = async (req: Request, res: Response) => {
        try {
            const routes = await this.routeService.getAllRoutes();
            res.json(routes);
        } catch (e: any) {
            res.status(500).json({ error: e.message });
        }
    };

    setBaseline = async (req: Request, res: Response) => {
        try {
            await this.routeService.setBaseline(req.params.id);
            res.status(200).send();
        } catch (e: any) {
            res.status(500).json({ error: e.message });
        }
    };

    getComparison = async (req: Request, res: Response) => {
        try {
            const comparison = await this.routeService.getComparison();
            res.json(comparison);
        } catch (e: any) {
            res.status(500).json({ error: e.message });
        }
    };
}
