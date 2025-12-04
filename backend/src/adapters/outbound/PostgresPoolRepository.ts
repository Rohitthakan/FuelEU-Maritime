import { PoolRepository } from '../../core/ports/PoolRepository';
import { Pool, PoolMember } from '../../core/domain/Pool';
import { db } from '../../infrastructure/db';

export class PostgresPoolRepository implements PoolRepository {
    async create(pool: Pool): Promise<void> {
        const client = await db.connect();
        try {
            await client.query('BEGIN');

            await client.query(
                'INSERT INTO pools (id, year, created_at) VALUES ($1, $2, $3)',
                [pool.id, pool.year, pool.createdAt]
            );

            for (const member of pool.members) {
                await client.query(
                    'INSERT INTO pool_members (pool_id, ship_id, cb_before, cb_after) VALUES ($1, $2, $3, $4)',
                    [pool.id, member.shipId, member.cbBefore, member.cbAfter]
                );
            }

            await client.query('COMMIT');
        } catch (e) {
            await client.query('ROLLBACK');
            throw e;
        } finally {
            client.release();
        }
    }

    async getAll(): Promise<Pool[]> {
        const poolRes = await db.query('SELECT * FROM pools');
        const pools: Pool[] = [];

        for (const row of poolRes.rows) {
            const membersRes = await db.query('SELECT * FROM pool_members WHERE pool_id = $1', [row.id]);
            const members: PoolMember[] = membersRes.rows.map((m: any) => ({
                shipId: m.ship_id,
                cbBefore: m.cb_before,
                cbAfter: m.cb_after
            }));

            pools.push({
                id: row.id,
                year: row.year,
                members,
                createdAt: row.created_at
            });
        }
        return pools;
    }
}
