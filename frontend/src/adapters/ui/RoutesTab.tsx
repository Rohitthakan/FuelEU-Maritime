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
            <div className="flex flex-col items-center justify-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
                <p className="text-gray-600 text-lg">Loading routes data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center">
                    <span className="text-5xl mb-4 block">⚠️</span>
                    <h3 className="text-xl font-bold text-red-800 mb-2">Error Loading Routes</h3>
                    <p className="text-red-600">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-3">Maritime Routes Overview</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    View and manage all registered routes. Set a baseline for comparison analysis.
                </p>
            </div>

            {/* Stats Cards - Centered */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white text-center transform hover:scale-105 transition-transform">
                    <p className="text-blue-100 text-sm mb-2">Total Routes</p>
                    <p className="text-4xl font-bold">{routes.length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white text-center transform hover:scale-105 transition-transform">
                    <p className="text-green-100 text-sm mb-2">Baseline Set</p>
                    <p className="text-3xl font-bold">{routes.filter(r => r.isBaseline).length > 0 ? '✅' : '❌'}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white text-center transform hover:scale-105 transition-transform">
                    <p className="text-purple-100 text-sm mb-2">Vessel Types</p>
                    <p className="text-4xl font-bold">{new Set(routes.map(r => r.vesselType)).size}</p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white text-center transform hover:scale-105 transition-transform">
                    <p className="text-orange-100 text-sm mb-2">Fuel Types</p>
                    <p className="text-4xl font-bold">{new Set(routes.map(r => r.fuelType)).size}</p>
                </div>
            </div>

            {/* Table - Centered */}
            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-gradient-to-r from-gray-100 to-gray-200">
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Route ID</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Vessel</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Fuel</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Year</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">GHG Intensity</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Baseline</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {routes.map((r, idx) => (
                                <tr key={r.id} className={`hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-sm font-bold text-blue-600">{r.routeId}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-sm text-gray-900">{r.vesselType}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-3 py-1 text-xs rounded-full font-bold ${r.fuelType === 'LNG' ? 'bg-green-100 text-green-800' :
                                                r.fuelType === 'HFO' ? 'bg-orange-100 text-orange-800' :
                                                    'bg-blue-100 text-blue-800'
                                            }`}>
                                            {r.fuelType}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-sm text-gray-900">{r.year}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-sm font-bold text-gray-900">{r.ghgIntensity}</span>
                                        <span className="text-xs text-gray-500 ml-1">gCO₂e/MJ</span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-2xl">
                                        {r.isBaseline ? '✅' : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {!r.isBaseline && (
                                            <button
                                                onClick={() => setBaseline(r.routeId)}
                                                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:scale-105"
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
