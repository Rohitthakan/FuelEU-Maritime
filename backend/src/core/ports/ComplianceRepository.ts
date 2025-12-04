import { ComplianceBalance } from '../domain/ComplianceBalance';

export interface ComplianceRepository {
    getByShipIdAndYear(shipId: string, year: number): Promise<ComplianceBalance | null>;
    save(compliance: ComplianceBalance): Promise<void>;
    bankSurplus(shipId: string, year: number, amount: number): Promise<void>;
    getBankedSurplus(shipId: string): Promise<number>;
}
