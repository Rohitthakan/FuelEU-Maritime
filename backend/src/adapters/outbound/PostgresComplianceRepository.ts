import { ComplianceRepository } from '../../core/ports/ComplianceRepository';
import { ComplianceBalance } from '../../core/domain/ComplianceBalance';
import { db } from '../../infrastructure/db';

export class PostgresComplianceRepository implements ComplianceRepository {
    async getByShipIdAndYear(shipId: string, year: number): Promise<ComplianceBalance | null> {
        const res = await db.query(
            'SELECT sc.*, be.amount_gco2eq as banked_surplus FROM ship_compliance sc LEFT JOIN bank_entries be ON sc.ship_id = be.ship_id AND sc.year = be.year WHERE sc.ship_id = $1 AND sc.year = $2',
            [shipId, year]
        );
        if (res.rows.length === 0) return null;
        return this.mapRowToCompliance(res.rows[0]);
    }

    async save(compliance: ComplianceBalance): Promise<void> {
        await db.query(
            'INSERT INTO ship_compliance (ship_id, year, cb_gco2eq) VALUES ($1, $2, $3) ON CONFLICT (ship_id, year) DO UPDATE SET cb_gco2eq = $3',
            [compliance.shipId, compliance.year, compliance.cb]
        );
    }

    async bankSurplus(shipId: string, year: number, amount: number): Promise<void> {
        await db.query(
            'INSERT INTO bank_entries (ship_id, year, amount_gco2eq) VALUES ($1, $2, $3)',
            [shipId, year, amount]
        );
    }

    async getBankedSurplus(shipId: string): Promise<number> {
        const res = await db.query(
            'SELECT SUM(amount_gco2eq) as total FROM bank_entries WHERE ship_id = $1',
            [shipId]
        );
        return res.rows[0].total || 0;
    }

    private mapRowToCompliance(row: any): ComplianceBalance {
        return {
            shipId: row.ship_id,
            year: row.year,
            cb: row.cb_gco2eq,
            bankedSurplus: row.banked_surplus || 0
        };
    }
}
