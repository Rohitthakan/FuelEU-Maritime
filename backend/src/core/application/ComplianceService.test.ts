import { ComplianceService } from './ComplianceService';
import { ComplianceRepository } from '../ports/ComplianceRepository';
import { RouteRepository } from '../ports/RouteRepository';

// Mocks
const mockComplianceRepo: ComplianceRepository = {
    getByShipIdAndYear: jest.fn(),
    save: jest.fn(),
    bankSurplus: jest.fn(),
    getBankedSurplus: jest.fn(),
};

const mockRouteRepo: RouteRepository = {
    getAll: jest.fn(),
    getById: jest.fn(),
    setBaseline: jest.fn(),
    getBaseline: jest.fn(),
};

describe('ComplianceService', () => {
    let service: ComplianceService;

    beforeEach(() => {
        service = new ComplianceService(mockComplianceRepo, mockRouteRepo);
        jest.clearAllMocks();
    });

    it('should calculate compliance correctly', async () => {
        (mockRouteRepo.getById as jest.Mock).mockResolvedValue({
            fuelConsumption: 5000,
            ghgIntensity: 91.0,
        });

        const result = await service.calculateCompliance('R001', 2024);

        // Target = 89.3368
        // Energy = 5000 * 41000 = 205,000,000
        // Diff = 89.3368 - 91.0 = -1.6632
        // CB = -1.6632 * 205,000,000 = -340,956,000

        expect(result.cb).toBeCloseTo(-340956000);
        expect(mockComplianceRepo.save).toHaveBeenCalled();
    });
});
