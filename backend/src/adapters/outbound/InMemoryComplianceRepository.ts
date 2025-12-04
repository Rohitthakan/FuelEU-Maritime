import { ComplianceBalance } from '../../core/domain/ComplianceBalance';
import { ComplianceRepository } from '../../core/ports/ComplianceRepository';

export class InMemoryComplianceRepository implements ComplianceRepository {
    private complianceRecords: Map<string, ComplianceBalance> = new Map();
    private bankEntries: { shipId: string; year: number; amount: number }[] = [];

    async save(compliance: ComplianceBalance): Promise<void> {
        const key = `${compliance.shipId}-${compliance.year}`;
        this.complianceRecords.set(key, compliance);
    }

    async getByShipIdAndYear(shipId: string, year: number): Promise<ComplianceBalance | null> {
        const key = `${shipId}-${year}`;
        return this.complianceRecords.get(key) || null;
    }

    async bankSurplus(shipId: string, year: number, amount: number): Promise<void> {
        this.bankEntries.push({ shipId, year, amount });
    }

    async getBankedSurplus(shipId: string): Promise<number> {
        return this.bankEntries
            .filter(e => e.shipId === shipId)
            .reduce((sum, e) => sum + e.amount, 0);
    }
}
