import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';

interface DashboardStats {
    totalItems: number;
    activeItems: number;
    lowStockItems: number;
    maintenanceItems: number;
    totalUsers?: number;
    adminUsers?: number;
}

interface RecentItem {
    id: number;
    name: string;
    category: string | null;
    quantity: number;
    status: string;
    created_at: string;
    creator: {
        name: string;
    };
}

interface SharedData {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
        };
    };
    [key: string]: unknown;
}

interface Props {
    stats: DashboardStats;
    recentItems: RecentItem[];
    [key: string]: unknown;
}

export default function Dashboard({ stats, recentItems }: Props) {
    const { auth } = usePage<SharedData>().props;
    const isAdmin = auth.user.role === 'admin';

    const getStatusBadgeVariant = (status: string) => {
        switch (status) {
            case 'active':
                return 'default';
            case 'inactive':
                return 'secondary';
            case 'maintenance':
                return 'destructive';
            default:
                return 'secondary';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'active':
                return '✅';
            case 'inactive':
                return '⭕';
            case 'maintenance':
                return '🛠️';
            default:
                return '❓';
        }
    };

    return (
        <AppShell>
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                        📊 Dashboard
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                        Welcome back, {auth.user.name}! Here's your inventory overview.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                            <span className="text-2xl">📦</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.totalItems}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                All items in system
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Items</CardTitle>
                            <span className="text-2xl">✅</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">{stats.activeItems}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                Ready for use
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
                            <span className="text-2xl">⚠️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-600">{stats.lowStockItems}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                ≤5 quantity remaining
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                            <span className="text-2xl">🛠️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">{stats.maintenanceItems}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                Items under repair
                            </p>
                        </CardContent>
                    </Card>

                    {/* Admin Stats */}
                    {isAdmin && stats.totalUsers && (
                        <>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                                    <span className="text-2xl">👥</span>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{stats.totalUsers}</div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">
                                        All system users
                                    </p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Administrators</CardTitle>
                                    <span className="text-2xl">👑</span>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-blue-600">{stats.adminUsers}</div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">
                                        Admin users
                                    </p>
                                </CardContent>
                            </Card>
                        </>
                    )}
                </div>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <span>⚡</span>
                            <span>Quick Actions</span>
                        </CardTitle>
                        <CardDescription>
                            Common tasks to get you started quickly
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/items/create">
                                <Button className="flex items-center space-x-2">
                                    <span>➕</span>
                                    <span>Add New Item</span>
                                </Button>
                            </Link>
                            
                            <Link href="/items">
                                <Button variant="outline" className="flex items-center space-x-2">
                                    <span>📋</span>
                                    <span>View All Items</span>
                                </Button>
                            </Link>

                            {isAdmin && (
                                <>
                                    <Link href="/users/create">
                                        <Button variant="outline" className="flex items-center space-x-2">
                                            <span>👤</span>
                                            <span>Add New User</span>
                                        </Button>
                                    </Link>
                                    
                                    <Link href="/users">
                                        <Button variant="outline" className="flex items-center space-x-2">
                                            <span>👥</span>
                                            <span>Manage Users</span>
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Items */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center space-x-2">
                                <span>🕒</span>
                                <span>Recent Items</span>
                            </CardTitle>
                            <CardDescription>
                                Latest items added to the system
                            </CardDescription>
                        </div>
                        <Link href="/items">
                            <Button variant="outline" size="sm">View All</Button>
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentItems.length > 0 ? (
                            <div className="space-y-4">
                                {recentItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-3">
                                                <span className="text-lg">📦</span>
                                                <div>
                                                    <Link 
                                                        href={`/items/${item.id}`}
                                                        className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 transition-colors"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                    <div className="text-sm text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                                                        <span>by {item.creator.name}</span>
                                                        {item.category && (
                                                            <>
                                                                <span>•</span>
                                                                <span>{item.category}</span>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <div className="text-right">
                                                <div className="text-sm font-medium">Qty: {item.quantity}</div>
                                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                                    {new Date(item.created_at).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <Badge variant={getStatusBadgeVariant(item.status)} className="flex items-center space-x-1">
                                                <span>{getStatusIcon(item.status)}</span>
                                                <span className="capitalize">{item.status}</span>
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <span className="text-4xl mb-4 block">📦</span>
                                <p className="text-slate-600 dark:text-slate-400 mb-4">No items added yet</p>
                                <Link href="/items/create">
                                    <Button>Add Your First Item</Button>
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppShell>
    );
}