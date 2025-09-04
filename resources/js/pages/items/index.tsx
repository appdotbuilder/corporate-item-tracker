import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link, router } from '@inertiajs/react';

interface User {
    id: number;
    name: string;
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
    creator: User;
}

interface PaginatedItems {
    data: Item[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Props {
    items: PaginatedItems;
    [key: string]: unknown;
}

export default function ItemsIndex({ items }: Props) {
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

    const handleDelete = (item: Item) => {
        if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
            router.delete(`/items/${item.id}`);
        }
    };

    return (
        <AppShell>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                            📦 Items
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-1">
                            Manage your inventory items ({items.total} total)
                        </p>
                    </div>
                    <Link href="/items/create">
                        <Button className="flex items-center space-x-2">
                            <span>➕</span>
                            <span>Add Item</span>
                        </Button>
                    </Link>
                </div>

                {/* Items Grid */}
                {items.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.data.map((item) => (
                            <Card key={item.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <CardTitle className="text-lg leading-tight">
                                                <Link 
                                                    href={`/items/${item.id}`}
                                                    className="hover:text-blue-600 transition-colors"
                                                >
                                                    {item.name}
                                                </Link>
                                            </CardTitle>
                                            {item.category && (
                                                <CardDescription className="mt-1">
                                                    📂 {item.category}
                                                </CardDescription>
                                            )}
                                        </div>
                                        <Badge variant={getStatusBadgeVariant(item.status)} className="flex items-center space-x-1 ml-2">
                                            <span>{getStatusIcon(item.status)}</span>
                                            <span className="capitalize">{item.status}</span>
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {/* Description */}
                                    {item.description && (
                                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                                            {item.description}
                                        </p>
                                    )}

                                    {/* Details Grid */}
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-slate-500 dark:text-slate-400">Quantity</span>
                                            <div className="font-medium flex items-center">
                                                <span className={item.quantity <= 5 ? 'text-orange-600' : ''}>
                                                    {item.quantity}
                                                </span>
                                                {item.quantity <= 5 && <span className="ml-1">⚠️</span>}
                                            </div>
                                        </div>
                                        
                                        {item.price && (
                                            <div>
                                                <span className="text-slate-500 dark:text-slate-400">Price</span>
                                                <div className="font-medium">${item.price}</div>
                                            </div>
                                        )}
                                        
                                        {item.location && (
                                            <div className="col-span-2">
                                                <span className="text-slate-500 dark:text-slate-400">Location</span>
                                                <div className="font-medium">📍 {item.location}</div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Meta Info */}
                                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                                            <span>by {item.creator.name}</span>
                                            <span>{new Date(item.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center space-x-2">
                                        <Link href={`/items/${item.id}`} className="flex-1">
                                            <Button variant="outline" size="sm" className="w-full">
                                                View Details
                                            </Button>
                                        </Link>
                                        <Link href={`/items/${item.id}/edit`}>
                                            <Button variant="outline" size="sm">
                                                ✏️
                                            </Button>
                                        </Link>
                                        <Button 
                                            variant="outline" 
                                            size="sm"
                                            onClick={() => handleDelete(item)}
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            🗑️
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="text-center py-16">
                            <span className="text-6xl mb-4 block">📦</span>
                            <h3 className="text-xl font-semibold mb-2">No items found</h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">
                                Start building your inventory by adding your first item.
                            </p>
                            <Link href="/items/create">
                                <Button>Add Your First Item</Button>
                            </Link>
                        </CardContent>
                    </Card>
                )}

                {/* Pagination */}
                {items.last_page > 1 && (
                    <div className="flex justify-center">
                        <div className="flex items-center space-x-2">
                            {items.links.map((link, index) => (
                                <div key={index}>
                                    {link.url ? (
                                        <Link 
                                            href={link.url}
                                            className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                                                link.active 
                                                    ? 'bg-blue-600 text-white border-blue-600' 
                                                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ) : (
                                        <span 
                                            className="px-3 py-2 text-sm text-slate-400 dark:text-slate-600"
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppShell>
    );
}