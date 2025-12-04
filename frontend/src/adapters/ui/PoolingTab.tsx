import React, { useState } from 'react';
import { api, type PoolMember } from '../infrastructure/apiClient';

export const PoolingTab: React.FC = () => {
    const [members, setMembers] = useState<PoolMember[]>([]);
    const [newShipId, setNewShipId] = useState('');
    const [newCb, setNewCb] = useState('');
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const addMember = () => {
        if (!newShipId || !newCb) {
            setError('Please enter both Ship ID and CB value');
            return;
        }
        setMembers([...members, { shipId: newShipId, cbBefore: parseFloat(newCb), cbAfter: 0 }]);
        setNewShipId('');
        setNewCb('');
        setError('');
    };

    const removeMember = (index: number) => {
        const newMembers = [...members];
        newMembers.splice(index, 1);
        setMembers(newMembers);
    };

    const createPool = async () => {
        try {
            setLoading(true);
            const res = await api.post('/pools', { year: 2025, members });
            setResult(res.data);
            setError('');
        } catch (e: any) {
            setError(e.response?.data?.error || 'Failed to create pool');
        } finally {
            setLoading(false);
        }
    };

    const totalCb = members.reduce((sum, m) => sum + m.cbBefore, 0);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-3">Pooling Management (Article 21)</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Create and manage emission pools by combining surplus and deficit ships.
                </p>
            </div>

            {/* Main Content - Centered */}
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left: Add Member Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-lg p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-6 text-center">
                                ➕ Add Pool Member
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 text-center">
                                        Ship ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. R001"
                                        value={newShipId}
                                        onChange={e => setNewShipId(e.target.value)}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition text-center font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 text-center">
                                        CB Before <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="e.g. 5000 or -2000"
                                        value={newCb}
                                        onChange={e => setNewCb(e.target.value)}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition text-center font-medium"
                                    />
                                    <p className="mt-2 text-xs text-gray-500 text-center">+ for surplus, - for deficit</p>
                                </div>
                                <button
                                    onClick={addMember}
                                    className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                                >
                                    ➕ Add to Pool
                                </button>
                            </div>
                        </div>

                        {/* Pool Summary */}
                        <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
                                📊 Pool Summary
                            </h3>
                            <div className="space-y-4">
                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-600 text-sm mb-1">Total Members</p>
                                    <p className="text-3xl font-bold text-gray-800">{members.length}</p>
                                </div>
                                <div className={`text-center p-6 rounded-xl shadow-lg ${totalCb >= 0 ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-red-500 to-pink-600'
                                    }`}>
                                    <p className="text-white text-sm mb-2 opacity-90">Total Pool CB</p>
                                    <p className="text-4xl font-bold text-white">
                                        {totalCb >= 0 ? '+' : ''}{totalCb.toLocaleString()}
                                    </p>
                                    <p className="text-white text-xs mt-2 opacity-90">gCO₂e</p>
                                </div>
                                <button
                                    onClick={createPool}
                                    disabled={totalCb < 0 || members.length === 0 || loading}
                                    className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all transform ${totalCb >= 0 && members.length > 0
                                            ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white hover:scale-105'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    {loading ? '⏳ Creating...' : '🔗 Create Pool'}
                                </button>
                                {totalCb < 0 && (
                                    <p className="text-xs text-red-600 text-center font-medium">
                                        ⚠️ Total CB must be ≥ 0
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right: Members Table & Results */}
                    <div className="lg:col-span-2">
                        {error && (
                            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6 text-center">
                                <span className="text-4xl mb-3 block">❌</span>
                                <p className="text-red-800 font-medium">{error}</p>
                            </div>
                        )}

                        {/* Members Table */}
                        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
                            <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-6 py-4 border-b-2 text-center">
                                <h3 className="text-lg font-bold text-gray-800">Pool Members</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full">
                                    <thead>
                                        <tr className="bg-gray-50">
                                            <th className="px-6 py-3 text-center text-sm font-bold text-gray-700 uppercase">Ship ID</th>
                                            <th className="px-6 py-3 text-center text-sm font-bold text-gray-700 uppercase">CB Before</th>
                                            <th className="px-6 py-3 text-center text-sm font-bold text-gray-700 uppercase">Type</th>
                                            <th className="px-6 py-3 text-center text-sm font-bold text-gray-700 uppercase">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {members.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-12 text-center">
                                                    <span className="text-5xl mb-4 block">📭</span>
                                                    <p className="text-gray-500 text-lg">No members added yet</p>
                                                    <p className="text-gray-400 text-sm mt-2">Use the form to add members</p>
                                                </td>
                                            </tr>
                                        ) : (
                                            members.map((m, i) => (
                                                <tr key={i} className="hover:bg-purple-50 transition-colors">
                                                    <td className="px-6 py-4 text-center">
                                                        <span className="text-sm font-bold text-blue-600">{m.shipId}</span>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <span className={`text-lg font-bold ${m.cbBefore >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                            {m.cbBefore >= 0 ? '+' : ''}{m.cbBefore.toLocaleString()}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${m.cbBefore >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                            }`}>
                                                            {m.cbBefore >= 0 ? '📈 Surplus' : '📉 Deficit'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <button
                                                            onClick={() => removeMember(i)}
                                                            className="px-4 py-2 text-red-600 hover:text-white hover:bg-red-600 font-medium text-sm rounded-lg transition"
                                                        >
                                                            🗑️ Remove
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Results */}
                        {result && (
                            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-xl overflow-hidden border-2 border-green-300">
                                <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4 text-center">
                                    <h3 className="text-xl font-bold text-white">
                                        ✅ Pool Created Successfully!
                                    </h3>
                                </div>
                                <div className="p-6">
                                    <table className="min-w-full">
                                        <thead>
                                            <tr className="bg-green-100">
                                                <th className="px-6 py-3 text-center text-sm font-bold text-green-800 uppercase">Ship</th>
                                                <th className="px-6 py-3 text-center text-sm font-bold text-green-800 uppercase">Before</th>
                                                <th className="px-6 py-3 text-center text-sm font-bold text-green-800 uppercase">After</th>
                                                <th className="px-6 py-3 text-center text-sm font-bold text-green-800 uppercase">Change</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-green-200">
                                            {result.members.map((m: any) => {
                                                const change = m.cbAfter - m.cbBefore;
                                                return (
                                                    <tr key={m.shipId} className="bg-white hover:bg-green-50 transition-colors">
                                                        <td className="px-6 py-4 text-center">
                                                            <span className="text-sm font-bold text-blue-600">{m.shipId}</span>
                                                        </td>
                                                        <td className="px-6 py-4 text-center">
                                                            <span className={`font-bold ${m.cbBefore >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                                                                {m.cbBefore.toLocaleString()}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-center">
                                                            <span className={`font-bold ${m.cbAfter >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                                                                {m.cbAfter.toLocaleString()}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-center">
                                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${change > 0 ? 'bg-green-100 text-green-800' :
                                                                    change < 0 ? 'bg-red-100 text-red-800' :
                                                                        'bg-gray-100 text-gray-800'
                                                                }`}>
                                                                {change > 0 ? '↑' : change < 0 ? '↓' : '='} {Math.abs(change).toLocaleString()}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
