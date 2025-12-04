import React, { useEffect, useState } from 'react';
import { api, type Route } from '../infrastructure/apiClient';

export const RoutesTab: React.FC = () => {
    const [routes, setRoutes] = useState<Route[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchRoutes();
    }, []);

    const fetchRoutes = async () => {
        try {
            setLoading(true);
            const res = await api.get('/routes');
            setRoutes(res.data);
            setError('');
        } catch (e) {
            setError('Failed to fetch routes. Please ensure backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const setBaseline = async (id: string) => {
        try {
            await api.post(`/routes/${id}/baseline`);
            fetchRoutes();
        } catch (e) {
            setError('Failed to set baseline.');
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-3"></div>
                <p className="text-gray-600">Loading routes...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                <p className="text-red-800 font-medium">{error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Routes Overview</h2>
                <p className="text-gray-600 text-sm">
                    View and manage all registered maritime routes
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg shadow p-4 text-center border border-gray-200">
                    <p className="text-gray-600 text-xs mb-1">Total Routes</p>
                    <p className="text-2xl font-bold text-gray-900">{routes.length}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center border border-gray-200">
                    <p className="text-gray-600 text-xs mb-1">Baseline Set</p>
                    <p className="text-2xl font-bold text-gray-900">{routes.filter(r => r.isBaseline).length > 0 ? '✅' : '❌'}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center border border-gray-200">
                    <p className="text-gray-600 text-xs mb-1">Vessel Types</p>
                    <p className="text-2xl font-bold text-gray-900">{new Set(routes.map(r => r.vesselType)).size}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center border border-gray-200">
                    <p className="text-gray-600 text-xs mb-1">Fuel Types</p>
                    <p className="text-2xl font-bold text-gray-900">{new Set(routes.map(r => r.fuelType)).size}</p>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-gray-100 border-b border-gray-200">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Route ID</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Vessel Type</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Fuel Type</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Year</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">GHG Intensity</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Fuel Consumption</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Distance</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Total Emissions</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Baseline</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {routes.map((r) => (
                                <tr key={r.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-sm font-medium text-blue-600">{r.routeId}</td>
                                    <td className="px-4 py-3 text-sm text-gray-900">{r.vesselType}</td>
                                    <td className="px-4 py-3 text-sm">
                                        <span className={`px-2 py-1 text-xs rounded font-medium ${r.fuelType === 'LNG' ? 'bg-green-100 text-green-800' :
                                            r.fuelType === 'HFO' ? 'bg-orange-100 text-orange-800' :
                                                'bg-blue-100 text-blue-800'
                                            }`}>
                                            {r.fuelType}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-900">{r.year}</td>
                                    <td className="px-4 py-3 text-sm">
                                        <span className="font-medium text-gray-900">{r.ghgIntensity}</span>
                                        <span className="text-xs text-gray-500 ml-1">gCO₂e/MJ</span>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <span className="font-medium text-gray-900">{r.fuelConsumption}</span>
                                        <span className="text-xs text-gray-500 ml-1">t</span>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <span className="font-medium text-gray-900">{r.distance.toLocaleString()}</span>
                                        <span className="text-xs text-gray-500 ml-1">km</span>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <span className="font-medium text-gray-900">{r.totalEmissions.toFixed(2)}</span>
                                        <span className="text-xs text-gray-500 ml-1">t</span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-center">
                                        {r.isBaseline ? '✅' : '-'}
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        {!r.isBaseline && (
                                            <button
                                                onClick={() => setBaseline(r.routeId)}
                                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition"
                                            >
                                                Set Baseline
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
