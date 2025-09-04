import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link, router } from '@inertiajs/react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Item {
    id: number;
    name: string;
    description: string | null;
    category: string | null;
    quantity: number;
    price: string | null;
    location: string | null;
    status: string;
    created_at: string;
    updated_at: string;
    creator: User;
}

interface Props {
    item: Item;
    [key: string]: unknown;
}

export default function ShowItem({ item }: Props) {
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

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
            router.delete(`/items/${item.id}`);
        }
    };

    return (
        <AppShell>
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                            <Link href="/items" className="hover:text-blue-600 transition-colors">Items</Link>
                            <span>/</span>
                            <span>{item.name}</span>
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                            📦 {item.name}
                        </h1>
                        <div className="flex items-center space-x-3">
                            <Badge variant={getStatusBadgeVariant(item.status)} className="flex items-center space-x-1">
                                <span>{getStatusIcon(item.status)}</span>
                                <span className="capitalize">{item.status}</span>
                            </Badge>
                            {item.category && (
                                <Badge variant="outline">
                                    📂 {item.category}
                                </Badge>
                            )}
                            {item.quantity <= 5 && (
                                <Badge variant="destructive">
                                    ⚠️ Low Stock
                                </Badge>
                            )}
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                        <Link href={`/items/${item.id}/edit`}>
                            <Button variant="outline">
                                ✏️ Edit
                            </Button>
                        </Link>
                        <Button 
                            variant="outline" 
                            onClick={handleDelete}
                            className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                        >
                            🗑️ Delete
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Description */}
                        {item.description && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>📝 Description</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                        {item.description}
                                    </p>
                                </CardContent>
                            </Card>
                        )}

                        {/* Inventory Details */}
                        <Card>
                            <CardHeader>
                                <CardTitle>📊 Inventory Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Quantity</span>
                                        <div className="text-2xl font-bold flex items-center mt-1">
                                            <span className={item.quantity <= 5 ? 'text-orange-600' : 'text-slate-900 dark:text-slate-100'}>
                                                {item.quantity}
                                            </span>
                                            {item.quantity <= 5 && <span className="ml-2 text-orange-600">⚠️</span>}
                                        </div>
                                        {item.quantity <= 5 && (
                                            <p className="text-sm text-orange-600 mt-1">Low stock alert</p>
                                        )}
                                    </div>

                                    {item.price && (
                                        <div>
                                            <span className="text-sm text-slate-500 dark:text-slate-400">Price per Unit</span>
                                            <div className="text-2xl font-bold text-green-600 mt-1">
                                                ${item.price}
                                            </div>
                                            {item.price && item.quantity > 0 && (
                                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                                    Total value: ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <div>
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Status</span>
                                        <div className="mt-1">
                                            <Badge variant={getStatusBadgeVariant(item.status)} className="flex items-center space-x-1 w-fit">
                                                <span>{getStatusIcon(item.status)}</span>
                                                <span className="capitalize">{item.status}</span>
                                            </Badge>
                                        </div>
                                    </div>

                                    {item.location && (
                                        <div>
                                            <span className="text-sm text-slate-500 dark:text-slate-400">Location</span>
                                            <div className="font-medium text-slate-900 dark:text-slate-100 mt-1">
                                                📍 {item.location}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle>⚡ Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Link href={`/items/${item.id}/edit`} className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        ✏️ Edit Item
                                    </Button>
                                </Link>
                                <Link href="/items/create" className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        ➕ Add Similar Item
                                    </Button>
                                </Link>
                                <Link href="/items" className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        📋 View All Items
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>

                        {/* Meta Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>ℹ️ Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Created by</span>
                                    <div className="font-medium text-slate-900 dark:text-slate-100">
                                        👤 {item.creator.name}
                                    </div>
                                    <div className="text-sm text-slate-500 dark:text-slate-400">
                                        {item.creator.email}
                                    </div>
                                </div>

                                <div>
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Created</span>
                                    <div className="font-medium text-slate-900 dark:text-slate-100">
                                        📅 {new Date(item.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </div>
                                    <div className="text-sm text-slate-500 dark:text-slate-400">
                                        {new Date(item.created_at).toLocaleTimeString()}
                                    </div>
                                </div>

                                {item.created_at !== item.updated_at && (
                                    <div>
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Last updated</span>
                                        <div className="font-medium text-slate-900 dark:text-slate-100">
                                            📅 {new Date(item.updated_at).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </div>
                                        <div className="text-sm text-slate-500 dark:text-slate-400">
                                            {new Date(item.updated_at).toLocaleTimeString()}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}