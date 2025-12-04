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
            setMessage('Surplus banked successfully! 🎉');
            setError('');
            fetchCompliance();
        } catch (e: any) {
            setError(e.response?.data?.error || 'Failed to bank surplus');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-3">Banking & Compliance (Article 20)</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Calculate compliance balance and manage banking of surplus emissions.
                </p>
            </div>

            {/* Input Form - Centered */}
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Check Compliance Balance</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Ship ID <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. R001"
                                value={shipId}
                                onChange={e => setShipId(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition text-center font-medium"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Year <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. 2025"
                                value={year}
                                onChange={e => setYear(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition text-center font-medium"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={fetchCompliance}
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Checking...
                                    </span>
                                ) : 'Check Compliance'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Messages - Centered */}
            {error && (
                <div className="max-w-2xl mx-auto">
                    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center">
                        <span className="text-5xl mb-4 block">❌</span>
                        <p className="text-red-800 font-medium">{error}</p>
                    </div>
                </div>
            )}

            {message && (
                <div className="max-w-2xl mx-auto">
                    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
                        <span className="text-5xl mb-4 block">✅</span>
                        <p className="text-green-800 font-medium">{message}</p>
                    </div>
                </div>
            )}

            {/* Results - Centered */}
            {compliance && (
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                        <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-8 py-6 text-center border-b-2">
                            <h3 className="text-2xl font-bold text-gray-800">
                                Compliance Status for {shipId} ({year})
                            </h3>
                        </div>
                        <div className="p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                <div className={`rounded-2xl shadow-xl p-8 text-center transform hover:scale-105 transition-transform ${compliance.cb >= 0
                                        ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                                        : 'bg-gradient-to-br from-red-500 to-pink-600'
                                    }`}>
                                    <p className="text-white text-sm mb-3 font-medium opacity-90">Compliance Balance (CB)</p>
                                    <p className={`text-5xl font-bold text-white mb-2`}>
                                        {compliance.cb >= 0 ? '+' : ''}{compliance.cb.toLocaleString()}
                                    </p>
                                    <p className="text-white text-sm mb-4 opacity-90">gCO₂e</p>
                                    <span className={`inline-block px-6 py-2 rounded-full text-sm font-bold ${compliance.cb >= 0 ? 'bg-white text-green-700' : 'bg-white text-red-700'
                                        }`}>
                                        {compliance.cb >= 0 ? '✅ Surplus' : '⚠️ Deficit'}
                                    </span>
                                </div>

                                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-8 text-center transform hover:scale-105 transition-transform">
                                    <p className="text-white text-sm mb-3 font-medium opacity-90">Banked Surplus</p>
                                    <p className="text-5xl font-bold text-white mb-2">
                                        {compliance.bankedSurplus.toLocaleString()}
                                    </p>
                                    <p className="text-white text-sm mb-4 opacity-90">gCO₂e</p>
                                    <span className="inline-block px-6 py-2 rounded-full text-sm font-bold bg-white text-blue-700">
                                        💰 Available
                                    </span>
                                </div>
                            </div>

                            <div className="text-center">
                                <button
                                    onClick={bankSurplus}
                                    disabled={compliance.cb <= 0 || loading}
                                    className={`px-12 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all transform ${compliance.cb > 0
                                            ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white hover:shadow-3xl hover:scale-110'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    {compliance.cb > 0 ? '🏦 Bank This Surplus' : '⚠️ Cannot Bank (No Surplus)'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
