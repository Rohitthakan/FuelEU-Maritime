import { Request, Response } from 'express';
import { ComplianceService } from '../../core/application/ComplianceService';

export class ComplianceController {
    constructor(private complianceService: ComplianceService) { }

    getCompliance = async (req: Request, res: Response) => {
        try {
            const { shipId, year } = req.query;
            if (!shipId || !year) {
                return res.status(400).json({ error: 'Missing shipId or year' });
            }
            const compliance = await this.complianceService.calculateCompliance(
                shipId as string,
                parseInt(year as string)
            );
            res.json(compliance);
        } catch (e: any) {
            res.status(500).json({ error: e.message });
        }
    };

    bankSurplus = async (req: Request, res: Response) => {
        try {
            const { shipId, year } = req.body;
            await this.complianceService.bankSurplus(shipId, year);
            res.status(200).send();
        } catch (e: any) {
            res.status(500).json({ error: e.message });
        }
    };

    getBankedSurplus = async (req: Request, res: Response) => {
        try {
            const { shipId } = req.query;
            if (!shipId) {
                return res.status(400).json({ error: 'Missing shipId' });
            }
            const surplus = await this.complianceService.getBankedSurplus(shipId as string);
            res.json({ surplus });
        } catch (e: any) {
            res.status(500).json({ error: e.message });
        }
    };
}
