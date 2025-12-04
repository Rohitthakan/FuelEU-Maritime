import React, { useState } from 'react';
import { api, type ComplianceBalance } from '../infrastructure/apiClient';

export const BankingTab: React.FC = () => {
    const [shipId, setShipId] = useState('');
    const [year, setYear] = useState('2025');
    const [compliance, setCompliance] = useState<ComplianceBalance | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const fetchCompliance = async () => {
        if (!shipId || !year) {
            setError('Please enter both Ship ID and Year');
            return;
        }
        try {
            setLoading(true);
            setError('');
            setMessage('');
            const res = await api.get(`/compliance/cb?shipId=${shipId}&year=${year}`);
            setCompliance(res.data);
        } catch (e: any) {
            setError(e.response?.data?.error || 'Failed to fetch compliance data');
            setCompliance(null);
        } finally {
            setLoading(false);
        }
    };

    const bankSurplus = async () => {
        try {
            setLoading(true);
            await api.post('/banking/bank', { shipId, year: parseInt(year) });
            setMessage('Surplus banked successfully!');
            setError('');
            fetchCompliance();
        } catch (e: any) {
            setError(e.response?.data?.error || 'Failed to bank surplus');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Banking & Compliance</h2>
                <p className="text-gray-600 text-sm">
                    Calculate compliance balance and manage banking of surplus emissions (Article 20)
                </p>
            </div>

            {/* Input Form */}
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Check Compliance Balance</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Ship ID <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. R001"
                            value={shipId}
                            onChange={e => setShipId(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-900"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Year <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. 2025"
                            value={year}
                            onChange={e => setYear(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-900"
                        />
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={fetchCompliance}
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded shadow-sm transition disabled:opacity-50 text-sm"
                        >
                            {loading ? 'Checking...' : 'Check Compliance'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Messages */}
            {error && (
                <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 rounded p-4 text-center">
                    <p className="text-red-800 font-medium text-sm">{error}</p>
                </div>
            )}

            {message && (
                <div className="max-w-2xl mx-auto bg-green-50 border border-green-200 rounded p-4 text-center">
                    <p className="text-green-800 font-medium text-sm">{message}</p>
                </div>
            )}

            {/* Results */}
            {compliance && (
                <div className="max-w-3xl mx-auto bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 text-center">
                        <h3 className="text-lg font-bold text-gray-800">
                            Compliance Status: {shipId} ({year})
                        </h3>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className={`rounded-lg p-6 text-center border ${compliance.cb >= 0
                                ? 'bg-green-50 border-green-200'
                                : 'bg-red-50 border-red-200'
                                }`}>
                                <p className="text-gray-600 text-xs mb-2 uppercase tracking-wide">Compliance Balance</p>
                                <p className={`text-3xl font-bold mb-2 ${compliance.cb >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                                    {compliance.cb >= 0 ? '+' : ''}{compliance.cb.toLocaleString()}
                                </p>
                                <p className="text-gray-500 text-xs mb-3">gCO₂e</p>
                                <span className={`inline-block px-3 py-1 rounded text-xs font-bold ${compliance.cb >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                    {compliance.cb >= 0 ? 'Surplus' : 'Deficit'}
                                </span>
                            </div>

                            <div className="bg-blue-50 rounded-lg p-6 text-center border border-blue-200">
                                <p className="text-gray-600 text-xs mb-2 uppercase tracking-wide">Banked Surplus</p>
                                <p className="text-3xl font-bold text-blue-700 mb-2">
                                    {compliance.bankedSurplus.toLocaleString()}
                                </p>
                                <p className="text-gray-500 text-xs mb-3">gCO₂e</p>
                                <span className="inline-block px-3 py-1 rounded text-xs font-bold bg-blue-100 text-blue-800">
                                    Available
                                </span>
                            </div>
                        </div>

                        <div className="text-center border-t pt-6">
                            <button
                                onClick={bankSurplus}
                                disabled={compliance.cb <= 0 || loading}
                                className={`px-8 py-3 rounded font-bold transition ${compliance.cb > 0
                                    ? 'bg-green-600 hover:bg-green-700 text-white shadow-sm'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                {compliance.cb > 0 ? 'Bank Surplus' : 'Cannot Bank (No Surplus)'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
