import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { usePage } from '@inertiajs/react';

interface SharedData {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
        } | null;
    };
    [key: string]: unknown;
}

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            {/* Header */}
            <header className="border-b border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">📦</span>
                            </div>
                            <span className="font-semibold text-xl text-slate-900 dark:text-slate-100">ItemTracker</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            {auth.user ? (
                                <>
                                    <Badge variant="secondary" className="hidden sm:flex">
                                        {auth.user.role === 'admin' ? '👑 Admin' : '👤 User'}
                                    </Badge>
                                    <Link href="/dashboard">
                                        <Button>Go to Dashboard</Button>
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link href="/login">
                                        <Button variant="ghost">Login</Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button>Get Started</Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="mb-8">
                        <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-full mb-6">
                            <span className="text-2xl">🏢</span>
                            <span className="text-blue-700 dark:text-blue-300 font-medium">Corporate Item Management</span>
                        </div>
                    </div>
                    
                    <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
                        📦 Professional
                        <br />
                        <span className="text-blue-600">Item Tracking</span>
                    </h1>
                    
                    <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
                        Streamline your corporate inventory management with our comprehensive tracking system. 
                        Monitor items, track quantities, manage locations, and maintain full visibility across your organization.
                    </p>

                    {!auth.user && (
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                            <Link href="/register">
                                <Button size="lg" className="text-lg px-8 py-3 bg-blue-600 hover:bg-blue-700">
                                    Start Tracking Items
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                                    Sign In to Continue
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-slate-800/50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                            ✨ Powerful Features for Modern Businesses
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                            Everything you need to manage your corporate inventory efficiently and professionally.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">📋</span>
                                </div>
                                <CardTitle>Comprehensive Tracking</CardTitle>
                                <CardDescription>
                                    Track all item details including name, category, quantity, location, and status in one centralized system.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">👥</span>
                                </div>
                                <CardTitle>Role-Based Access</CardTitle>
                                <CardDescription>
                                    Secure system with Admin and User roles. Admins can manage users while everyone can track items effectively.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">⚡</span>
                                </div>
                                <CardTitle>Real-Time Updates</CardTitle>
                                <CardDescription>
                                    Instant updates across the system when items are added, modified, or moved. Always stay current.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">📊</span>
                                </div>
                                <CardTitle>Smart Analytics</CardTitle>
                                <CardDescription>
                                    Get insights into your inventory with analytics on active items, low stock alerts, and maintenance tracking.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">🛠️</span>
                                </div>
                                <CardTitle>Status Management</CardTitle>
                                <CardDescription>
                                    Track item status (Active, Inactive, Maintenance) to ensure optimal operational efficiency.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">🏢</span>
                                </div>
                                <CardTitle>Corporate Ready</CardTitle>
                                <CardDescription>
                                    Professional interface designed for corporate environments with clean, modern aesthetics.
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Demo Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8">
                        🎯 Built for Professional Teams
                    </h2>
                    
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 mb-8">
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl text-white">📦</span>
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Add Items</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">
                                    Easily add new items with details like category, quantity, price, and location
                                </p>
                            </div>
                            
                            <div className="text-center">
                                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl text-white">📊</span>
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Track Status</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">
                                    Monitor item status, quantities, and get low-stock alerts automatically
                                </p>
                            </div>
                            
                            <div className="text-center">
                                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl text-white">👥</span>
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Team Management</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">
                                    Admins can create and manage user accounts with appropriate permissions
                                </p>
                            </div>
                        </div>
                    </div>

                    {!auth.user && (
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                                Ready to get started? 🚀
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">
                                Join thousands of teams already using ItemTracker to manage their corporate inventory.
                            </p>
                            <Link href="/register">
                                <Button size="lg" className="text-lg px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                    Create Your Account Today
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-200 dark:border-slate-700 py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                            <span className="text-white font-bold text-xs">📦</span>
                        </div>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">ItemTracker</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">
                        Professional item tracking for modern businesses. Built with Laravel and React.
                    </p>
                </div>
            </footer>
        </div>
    );
}