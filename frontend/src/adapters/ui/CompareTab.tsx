import React, { useEffect, useState } from 'react';
import { api, type Route } from '../infrastructure/apiClient';

export const CompareTab: React.FC = () => {
    const [data, setData] = useState<{ baseline: Route; others: Route[] } | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchComparison();
    }, []);

    const fetchComparison = async () => {
        try {
            setLoading(true);
            const res = await api.get('/routes/comparison');
            setData(res.data);
            setError('');
        } catch (e) {
            setError('Failed to fetch comparison data.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mb-4"></div>
                <p className="text-gray-600 text-lg">Loading comparison data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center">
                    <span className="text-5xl mb-4 block">⚠️</span>
                    <h3 className="text-xl font-bold text-red-800 mb-2">Error</h3>
                    <p className="text-red-600">{error}</p>
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-8 text-center">
                    <span className="text-6xl mb-4 block">ℹ️</span>
                    <h3 className="text-2xl font-bold text-yellow-800 mb-3">No Baseline Set</h3>
                    <p className="text-yellow-700 text-lg">
                        Please go to the Routes tab and set a baseline route to enable comparison.
                    </p>
                </div>
            </div>
        );
    }

    const target = 89.3368;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-3">Route Comparison Analysis</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Compare all routes against the baseline to assess compliance status.
                </p>
            </div>

            {/* Baseline Card - Centered */}
            <div className="max-w-4xl mx-auto">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-xl p-8 text-white">
                    <h3 className="text-xl font-bold mb-6 text-center">Baseline Route Information</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div>
                            <p className="text-blue-100 text-sm mb-1">Route ID</p>
                            <p className="text-2xl font-bold">{data.baseline.routeId}</p>
                        </div>
                        <div>
                            <p className="text-blue-100 text-sm mb-1">GHG Intensity</p>
                            <p className="text-2xl font-bold">{data.baseline.ghgIntensity}</p>
                        </div>
                        <div>
                            <p className="text-blue-100 text-sm mb-1">Target</p>
                            <p className="text-2xl font-bold">{target}</p>
                        </div>
                        <div>
                            <p className="text-blue-100 text-sm mb-1">Vessel Type</p>
                            <p className="text-xl font-bold">{data.baseline.vesselType}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Comparison Table - Centered */}
            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-gradient-to-r from-gray-100 to-gray-200">
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Route ID</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Vessel</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">GHG Intensity</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">% Diff</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">vs Target</th>
                                <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {data.others.map((r, idx) => {
                                const diff = ((r.ghgIntensity / data.baseline.ghgIntensity) - 1) * 100;
                                const compliant = r.ghgIntensity <= target;
                                const vsTarget = ((r.ghgIntensity / target) - 1) * 100;

                                return (
                                    <tr key={r.id} className={`hover:bg-green-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-bold text-blue-600">{r.routeId}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center text-sm text-gray-900">{r.vesselType}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-bold text-gray-900">{r.ghgIntensity}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${diff > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                                                }`}>
                                                {diff > 0 ? '↑' : '↓'} {Math.abs(diff).toFixed(2)}%
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${vsTarget > 0 ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                {vsTarget > 0 ? '+' : ''}{vsTarget.toFixed(2)}%
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-4 py-2 rounded-full text-sm font-bold ${compliant ? 'bg-green-100 text-green-800 border-2 border-green-400' : 'bg-red-100 text-red-800 border-2 border-red-400'
                                                }`}>
                                                {compliant ? '✅ Compliant' : '❌ Non-Compliant'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary - Centered */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white text-center">
                    <p className="text-green-100 text-sm mb-2">Compliant</p>
                    <p className="text-4xl font-bold">{data.others.filter(r => r.ghgIntensity <= target).length}</p>
                </div>
                <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white text-center">
                    <p className="text-red-100 text-sm mb-2">Non-Compliant</p>
                    <p className="text-4xl font-bold">{data.others.filter(r => r.ghgIntensity > target).length}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white text-center">
                    <p className="text-blue-100 text-sm mb-2">Total</p>
                    <p className="text-4xl font-bold">{data.others.length}</p>
                </div>
            </div>
        </div>
    );
};
