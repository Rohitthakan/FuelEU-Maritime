import { PoolRepository } from '../ports/PoolRepository';
import { Pool, PoolMember } from '../domain/Pool';

export class PoolService {
    constructor(private poolRepo: PoolRepository) { }

    async createPool(year: number, members: PoolMember[]): Promise<Pool> {
        const totalCb = members.reduce((sum, m) => sum + m.cbBefore, 0);

        if (totalCb < 0) {
            throw new Error('Pool total compliance balance must be non-negative');
        }

        // Validate rules:
        // Deficit ship cannot exit worse (cbAfter >= cbBefore)
        // Surplus ship cannot exit negative (cbAfter >= 0)

        // Greedy allocation logic:
        // 1. Sort members: Surplus (desc), then Deficit (asc)
        // 2. Distribute surplus to deficits

        // Simple implementation:
        // Calculate total surplus and total deficit
        // If total surplus >= total deficit, we can cover all deficits.
        // If not, we can't (but we already checked totalCb >= 0, so we can).

        // Allocation strategy:
        // Set all deficits to 0 (or improve them).
        // Reduce surplus proportionally or greedily.

        // For this assignment, let's just ensure the validation rules are met.
        // The user might provide cbAfter, or we calculate it?
        // The prompt says: "Greedy allocation: Sort members desc by CB, Transfer surplus to deficits, Return cb_after per member"

        // Let's implement the greedy allocation here.
        const sortedMembers = [...members].sort((a, b) => b.cbBefore - a.cbBefore);
        const surplusShips = sortedMembers.filter(m => m.cbBefore > 0);
        const deficitShips = sortedMembers.filter(m => m.cbBefore < 0);

        let availableSurplus = surplusShips.reduce((sum, m) => sum + m.cbBefore, 0);

        // Map to track changes
        const memberMap = new Map<string, PoolMember>();
        members.forEach(m => memberMap.set(m.shipId, { ...m, cbAfter: m.cbBefore }));

        // Pay off deficits
        for (const deficitShip of deficitShips) {
            const deficit = -deficitShip.cbBefore;
            if (availableSurplus >= deficit) {
                // Fully cover
                const m = memberMap.get(deficitShip.shipId)!;
                m.cbAfter = 0;
                availableSurplus -= deficit;

                // Deduct from surplus ships (proportional or greedy? Greedy from top)
                let remainingDeduction = deficit;
                for (const surplusShip of surplusShips) {
                    const s = memberMap.get(surplusShip.shipId)!;
                    if (s.cbAfter > 0) {
                        const take = Math.min(s.cbAfter, remainingDeduction);
                        s.cbAfter -= take;
                        remainingDeduction -= take;
                        if (remainingDeduction === 0) break;
                    }
                }
            } else {
                // Should not happen if totalCb >= 0
                throw new Error('Unexpected error: Insufficient surplus despite positive total');
            }
        }

        const finalMembers = Array.from(memberMap.values());

        // Final Validation
        for (const m of finalMembers) {
            if (m.cbBefore < 0 && m.cbAfter < m.cbBefore) {
                throw new Error(`Deficit ship ${m.shipId} cannot exit worse`);
            }
            if (m.cbBefore > 0 && m.cbAfter < 0) {
                throw new Error(`Surplus ship ${m.shipId} cannot exit negative`);
            }
        }

        const pool: Pool = {
            id: Date.now().toString(), // Simple ID
            year,
            members: finalMembers,
            createdAt: new Date()
        };

        await this.poolRepo.create(pool);
        return pool;
    }
}
