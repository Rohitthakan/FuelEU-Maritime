import express from 'express';
import cors from 'cors';
import { PostgresRouteRepository } from './adapters/outbound/PostgresRouteRepository';
import { PostgresComplianceRepository } from './adapters/outbound/PostgresComplianceRepository';
import { PostgresPoolRepository } from './adapters/outbound/PostgresPoolRepository';
import { InMemoryRouteRepository } from './adapters/outbound/InMemoryRouteRepository';
import { InMemoryComplianceRepository } from './adapters/outbound/InMemoryComplianceRepository';
import { InMemoryPoolRepository } from './adapters/outbound/InMemoryPoolRepository';
import { RouteService } from './core/application/RouteService';
import { ComplianceService } from './core/application/ComplianceService';
import { PoolService } from './core/application/PoolService';
import { RouteController } from './adapters/inbound/RouteController';
import { ComplianceController } from './adapters/inbound/ComplianceController';
import { PoolController } from './adapters/inbound/PoolController';
import { db } from './infrastructure/db';

const app = express();
app.use(cors());
app.use(express.json());

// Dependency Injection
let routeRepo: any;
let complianceRepo: any;
let poolRepo: any;

// Try to connect to DB
db.connect().then(() => {
    console.log('Connected to PostgreSQL');
    routeRepo = new PostgresRouteRepository();
    complianceRepo = new PostgresComplianceRepository();
    poolRepo = new PostgresPoolRepository();
    initializeControllers();
}).catch((err) => {
    console.warn('Failed to connect to PostgreSQL, using In-Memory Repositories');
    console.warn(err.message);
    routeRepo = new InMemoryRouteRepository();
    complianceRepo = new InMemoryComplianceRepository();
    poolRepo = new InMemoryPoolRepository();
    initializeControllers();
});

function initializeControllers() {
    const routeService = new RouteService(routeRepo);
    const complianceService = new ComplianceService(complianceRepo, routeRepo);
    const poolService = new PoolService(poolRepo);

    const routeController = new RouteController(routeService);
    const complianceController = new ComplianceController(complianceService);
    const poolController = new PoolController(poolService);

    // Routes
    app.get('/', (req, res) => {
        res.send('FuelEU Maritime API is running');
    });

    app.get('/routes', routeController.getAll);
    app.post('/routes/:id/baseline', routeController.setBaseline);
    app.get('/routes/comparison', routeController.getComparison);

    app.get('/compliance/cb', complianceController.getCompliance);
    app.post('/banking/bank', complianceController.bankSurplus);
    app.get('/banking/records', complianceController.getBankedSurplus);

    app.post('/pools', poolController.createPool);
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
