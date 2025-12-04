import { ComplianceRepository } from '../ports/ComplianceRepository';
import { ComplianceBalance } from '../domain/ComplianceBalance';
import { RouteRepository } from '../ports/RouteRepository';

export class ComplianceService {
    private readonly TARGET_INTENSITY = 89.3368;
    private readonly ENERGY_FACTOR = 41000;

    constructor(
        private complianceRepo: ComplianceRepository,
        private routeRepo: RouteRepository
    ) { }

    async calculateCompliance(shipId: string, year: number): Promise<ComplianceBalance> {
        // In a real app, we'd fetch routes for the ship and year.
        // For this assignment, we assume routes map to ships 1:1 or we aggregate.
        // Let's assume routeId maps to shipId for simplicity or we fetch by shipId.
        // Since the dataset has routeId, let's assume routeId is the ship identifier for now.

        const route = await this.routeRepo.getById(shipId);
        if (!route) {
            throw new Error('Ship/Route not found');
        }

        const energyInScope = route.fuelConsumption * this.ENERGY_FACTOR;
        const cb = (this.TARGET_INTENSITY - route.ghgIntensity) * energyInScope;

        const compliance: ComplianceBalance = {
            shipId,
            year,
            cb,
            bankedSurplus: 0 // Default, will be updated if exists
        };

        await this.complianceRepo.save(compliance);
        return compliance;
    }

    async bankSurplus(shipId: string, year: number): Promise<void> {
        const compliance = await this.complianceRepo.getByShipIdAndYear(shipId, year);
        if (!compliance) {
            throw new Error('Compliance record not found');
        }

        if (compliance.cb <= 0) {
            throw new Error('Cannot bank deficit or zero balance');
        }

        await this.complianceRepo.bankSurplus(shipId, year, compliance.cb);
    }

    async getBankedSurplus(shipId: string): Promise<number> {
        return this.complianceRepo.getBankedSurplus(shipId);
    }
}
