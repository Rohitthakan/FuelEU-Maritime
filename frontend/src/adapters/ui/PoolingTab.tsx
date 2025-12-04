import React, { useState } from 'react';
import { api, type PoolMember, type Pool } from '../infrastructure/apiClient';

export const PoolingTab: React.FC = () => {
    const [members, setMembers] = useState<PoolMember[]>([]);
    const [newMemberId, setNewMemberId] = useState('');
    const [newMemberCb, setNewMemberCb] = useState('');
    const [poolResult, setPoolResult] = useState<Pool | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const addMember = () => {
        if (!newMemberId || !newMemberCb) {
            setError('Please enter both Ship ID and Compliance Balance');
            return;
        }
        const cb = parseFloat(newMemberCb);
        if (isNaN(cb)) {
            setError('Compliance Balance must be a number');
            return;
        }

        // Initialize cbAfter to 0 or same as cbBefore, backend will recalculate
        setMembers([...members, { shipId: newMemberId, cbBefore: cb, cbAfter: 0 }]);
        setNewMemberId('');
        setNewMemberCb('');
        setError('');
    };

    const removeMember = (index: number) => {
        const updated = [...members];
        updated.splice(index, 1);
        setMembers(updated);
    };

    const createPool = async () => {
        if (members.length < 2) {
            setError('A pool must have at least 2 members');
            return;
        }
        try {
            setLoading(true);
            const res = await api.post('/pools', { year: 2025, members });
            setPoolResult(res.data);
            setError('');
        } catch (e: any) {
            setError(e.response?.data?.error || 'Failed to create pool');
        } finally {
            setLoading(false);
        }
    };

    // Calculate pool sum from result if available, otherwise from current members
    const poolSum = poolResult
        ? poolResult.members.reduce((sum, m) => sum + m.cbBefore, 0)
        : members.reduce((sum, m) => sum + m.cbBefore, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Pooling Management</h2>
                <p className="text-gray-600 text-sm">
                    Create and manage pools to balance compliance across multiple ships (Article 21)
                </p>
            </div>

            {/* Add Member Form */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Add Pool Member</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Ship ID</label>
                        <input
                            type="text"
                            placeholder="e.g. Ship A"
                            value={newMemberId}
                            onChange={e => setNewMemberId(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-900"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Compliance Balance</label>
                        <input
                            type="number"
                            placeholder="e.g. 1000 or -500"
                            value={newMemberCb}
                            onChange={e => setNewMemberCb(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-900"
                        />
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={addMember}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded shadow-sm transition text-sm"
                        >
                            Add Member
                        </button>
                    </div>
                </div>
                {error && <p className="text-red-600 text-xs mt-2">{error}</p>}
            </div>

            {/* Members List */}
            {members.length > 0 && (
                <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800">Current Pool Members</h3>
                        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
                            {members.length} Ships
                        </span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ship ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Compliance Balance</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {members.map((m, idx) => (
                                    <tr key={idx}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{m.shipId}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{m.cbBefore}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${m.cbBefore >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {m.cbBefore >= 0 ? 'Surplus' : 'Deficit'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => removeMember(idx)} className="text-red-600 hover:text-red-900">Remove</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center">
                        <button
                            onClick={createPool}
                            disabled={loading || members.length < 2}
                            className={`px-6 py-2 rounded font-bold text-white transition ${members.length >= 2
                                ? 'bg-green-600 hover:bg-green-700 shadow-sm'
                                : 'bg-gray-400 cursor-not-allowed'
                                }`}
                        >
                            {loading ? 'Calculating...' : 'Calculate Pool Results'}
                        </button>
                    </div>
                </div>
            )}

            {/* Pool Results */}
            {poolResult && (
                <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 text-center">
                        <h3 className="text-lg font-bold text-gray-800">Pool Calculation Results</h3>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-blue-50 rounded p-4 text-center border border-blue-100">
                                <p className="text-blue-800 text-xs mb-1">Total Pool Balance</p>
                                <p className={`text-2xl font-bold ${poolSum >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                                    {poolSum > 0 ? '+' : ''}{poolSum}
                                </p>
                            </div>
                            <div className="bg-purple-50 rounded p-4 text-center border border-purple-100">
                                <p className="text-purple-800 text-xs mb-1">Pool ID</p>
                                <p className="text-xl font-bold text-purple-900">{poolResult.id.substring(0, 8)}...</p>
                            </div>
                            <div className="bg-green-50 rounded p-4 text-center border border-green-100">
                                <p className="text-green-800 text-xs mb-1">Status</p>
                                <p className="text-xl font-bold text-green-900">
                                    {poolResult.members.reduce((sum, m) => sum + m.cbBefore, 0) >= 0 ? 'Compliant' : 'Non-Compliant'}
                                </p>
                            </div>
                        </div>

                        <h4 className="font-bold text-gray-700 mb-3 text-sm">Member Distribution</h4>
                        <div className="overflow-x-auto border rounded">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Ship ID</th>
                                        <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">Before</th>
                                        <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">After</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {poolResult.members.map((m, idx) => (
                                        <tr key={idx}>
                                            <td className="px-4 py-2 text-sm font-medium text-gray-900">{m.shipId}</td>
                                            <td className={`px-4 py-2 text-sm text-right ${m.cbBefore >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {m.cbBefore}
                                            </td>
                                            <td className={`px-4 py-2 text-sm text-right font-bold ${m.cbAfter >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {m.cbAfter}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
