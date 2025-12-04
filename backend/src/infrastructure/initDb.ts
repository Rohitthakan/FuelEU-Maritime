import { db } from './db';
import fs from 'fs';
import path from 'path';

async function initDb() {
    try {
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        await db.query(schema);
        console.log('Schema applied successfully.');

        // Seed Data
        const routesCount = await db.query('SELECT COUNT(*) FROM routes');
        if (parseInt(routesCount.rows[0].count) === 0) {
            console.log('Seeding data...');
            const seedQuery = `
        INSERT INTO routes (route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline) VALUES
        ('R001', 'Container', 'HFO', 2024, 91.0, 5000, 12000, 4500, FALSE),
        ('R002', 'BulkCarrier', 'LNG', 2024, 88.0, 4800, 11500, 4200, FALSE),
        ('R003', 'Tanker', 'MGO', 2024, 93.5, 5100, 12500, 4700, FALSE),
        ('R004', 'RoRo', 'HFO', 2025, 89.2, 4900, 11800, 4300, FALSE),
        ('R005', 'Container', 'LNG', 2025, 90.5, 4950, 11900, 4400, FALSE);
      `;
            await db.query(seedQuery);
            console.log('Seed data inserted.');
        } else {
            console.log('Data already exists, skipping seed.');
        }
    } catch (err) {
        console.error('CRITICAL ERROR: Could not connect to the database.');
        console.error('Please ensure PostgreSQL is running and the credentials in .env are correct.');
        console.error('Error details:', err);
        process.exit(1);
    } finally {
        await db.end();
    }
}

initDb();
