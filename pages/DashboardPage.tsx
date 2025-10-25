
import React, { useState, useEffect } from 'react';
import { getStats } from '../services/geminiService';

const designHistory = [
    { id: 1, name: 'Bio-luminescent Lamp', status: 'Image Generated', date: '2023-10-27', imageUrl: 'https://picsum.photos/seed/lamp/200' },
    { id: 2, name: 'Custom Drone Body', status: '3D Model Ready', date: '2023-10-26', imageUrl: 'https://picsum.photos/seed/drone/200' },
    { id: 3, name: 'Articulated Desk Toy', status: 'Image Generated', date: '2023-10-25', imageUrl: 'https://picsum.photos/seed/toy/200' },
];

const orderStatus = [
    { id: 'ORD-001', item: 'Geometric Planter', status: 'Printing', progress: 65 },
    { id: 'ORD-002', item: 'Custom Phone Stand', status: 'Shipped', progress: 100 },
];

type Stats = {
    totalGenerations: number;
    objectsPrinted: number;
    activeUsers: number;
};

export function DashboardPage() {
    const [stats, setStats] = useState<Stats | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getStats();
                setStats(data);
            } catch (error) {
                console.error("Failed to fetch stats:", error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content: Design History & Orders */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Design History */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4">My Design History</h2>
                        <div className="bg-gray-800/50 p-4 rounded-2xl border border-white/10 space-y-4">
                            {designHistory.map(item => (
                                <div key={item.id} className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
                                    <div className="flex items-center space-x-4">
                                        <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                                        <div>
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-sm text-gray-400">{item.date}</p>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${item.status === '3D Model Ready' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-emerald-500/20 text-emerald-300'}`}>{item.status}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Order Status */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Order Status</h2>
                        <div className="bg-gray-800/50 p-4 rounded-2xl border border-white/10 space-y-4">
                            {orderStatus.map(order => (
                                <div key={order.id} className="bg-gray-900/50 p-3 rounded-lg">
                                    <div className="flex justify-between items-center mb-2">
                                        <div>
                                            <p className="font-semibold">{order.item}</p>
                                            <p className="text-sm text-gray-500">{order.id}</p>
                                        </div>
                                        <p className="font-medium text-emerald-400">{order.status}</p>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                                        <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${order.progress}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar: Stats, Eco Score & Shortcuts */}
                <aside className="space-y-8">
                    <div className="bg-gray-800/50 p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-bold mb-4">AI Stats</h3>
                        {stats ? (
                            <div className="space-y-3">
                                <div className="flex justify-between items-baseline">
                                    <span className="text-gray-400">Total Generations</span>
                                    <span className="font-semibold text-lg text-emerald-300">{stats.totalGenerations.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="text-gray-400">Objects Printed</span>
                                    <span className="font-semibold text-lg text-emerald-300">{stats.objectsPrinted.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="text-gray-400">Active Users</span>
                                    <span className="font-semibold text-lg text-emerald-300">{stats.activeUsers.toLocaleString()}</span>
                                </div>
                            </div>
                        ) : (
                            <p className="text-gray-400">Loading stats...</p>
                        )}
                    </div>

                    <div className="bg-gray-800/50 p-6 rounded-2xl border border-white/10 text-center">
                        <h3 className="text-xl font-bold mb-2">Eco-Impact Score</h3>
                        <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                            1,240
                        </p>
                        <p className="text-gray-400">points</p>
                    </div>
                     <div className="bg-gray-800/50 p-6 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-bold mb-4">Shortcuts</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Workshops & Events</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Ravion Updates</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Refer a Friend</a></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
}
