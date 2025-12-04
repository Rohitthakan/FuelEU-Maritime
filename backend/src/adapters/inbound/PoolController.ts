import { Request, Response } from 'express';
import { PoolService } from '../../core/application/PoolService';

export class PoolController {
    constructor(private poolService: PoolService) { }

    createPool = async (req: Request, res: Response) => {
        try {
            const { year, members } = req.body;
            const pool = await this.poolService.createPool(year, members);
            res.json(pool);
        } catch (e: any) {
            res.status(400).json({ error: e.message });
        }
    };
}
