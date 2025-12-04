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
            <div className="flex flex-col items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-3"></div>
                <p className="text-gray-600">Loading comparison data...</p>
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

    if (!data) {
        return (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-yellow-800 mb-2">No Baseline Set</h3>
                <p className="text-yellow-700">
                    Please go to the Routes tab and set a baseline route to enable comparison.
                </p>
            </div>
        );
    }

    const target = 89.3368;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Route Comparison Analysis</h2>
                <p className="text-gray-600 text-sm">
                    Compare all routes against the baseline to assess compliance status
                </p>
            </div>

            {/* Baseline Card */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Baseline Route Information</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                        <p className="text-gray-500 text-xs mb-1">Route ID</p>
                        <p className="text-xl font-bold text-blue-600">{data.baseline.routeId}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-xs mb-1">GHG Intensity</p>
                        <p className="text-xl font-bold text-gray-900">{data.baseline.ghgIntensity}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-xs mb-1">Target (2025)</p>
                        <p className="text-xl font-bold text-gray-900">{target}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-xs mb-1">Vessel Type</p>
                        <p className="text-xl font-bold text-gray-900">{data.baseline.vesselType}</p>
                    </div>
                </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-gray-100 border-b border-gray-200">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Route ID</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Vessel</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">GHG Intensity</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">% Diff</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">vs Target</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Compliance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {data.others.map((r) => {
                                const diff = ((r.ghgIntensity / data.baseline.ghgIntensity) - 1) * 100;
                                const compliant = r.ghgIntensity <= target;
                                const vsTarget = ((r.ghgIntensity / target) - 1) * 100;

                                return (
                                    <tr key={r.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-sm font-medium text-blue-600">{r.routeId}</td>
                                        <td className="px-4 py-3 text-sm text-gray-900">{r.vesselType}</td>
                                        <td className="px-4 py-3 text-sm text-gray-900">{r.ghgIntensity}</td>
                                        <td className="px-4 py-3 text-sm">
                                            <span className={`font-medium ${diff > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                                {diff > 0 ? '↑' : '↓'} {Math.abs(diff).toFixed(2)}%
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-sm">
                                            <span className={`font-medium ${vsTarget > 0 ? 'text-orange-600' : 'text-blue-600'}`}>
                                                {vsTarget > 0 ? '+' : ''}{vsTarget.toFixed(2)}%
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-sm">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${compliant ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {compliant ? 'Compliant' : 'Non-Compliant'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded-lg p-4 text-center border border-green-200">
                    <p className="text-green-800 text-xs mb-1">Compliant Routes</p>
                    <p className="text-2xl font-bold text-green-900">{data.others.filter(r => r.ghgIntensity <= target).length}</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4 text-center border border-red-200">
                    <p className="text-red-800 text-xs mb-1">Non-Compliant Routes</p>
                    <p className="text-2xl font-bold text-red-900">{data.others.filter(r => r.ghgIntensity > target).length}</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
                    <p className="text-blue-800 text-xs mb-1">Total Comparisons</p>
                    <p className="text-2xl font-bold text-blue-900">{data.others.length}</p>
                </div>
            </div>
        </div>
    );
};
