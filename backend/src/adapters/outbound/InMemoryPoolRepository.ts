import { Pool } from '../../core/domain/Pool';
import { PoolRepository } from '../../core/ports/PoolRepository';

export class InMemoryPoolRepository implements PoolRepository {
    private pools: Pool[] = [];

    async create(pool: Pool): Promise<void> {
        this.pools.push(pool);
    }

    async getAll(): Promise<Pool[]> {
        return this.pools;
    }
}
