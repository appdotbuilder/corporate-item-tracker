import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm, Link } from '@inertiajs/react';

interface Item {
    id: number;
    name: string;
    description: string | null;
    category: string | null;
    quantity: number;
    price: string | null;
    location: string | null;
    status: string;
}



interface Props {
    item: Item;
    [key: string]: unknown;
}

export default function EditItem({ item }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: item.name,
        description: item.description || '',
        category: item.category || '',
        quantity: item.quantity,
        price: item.price || '',
        location: item.location || '',
        status: item.status,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/items/${item.id}`);
    };

    const categories = [
        'Electronics',
        'Office Supplies',
        'Equipment',
        'Furniture',
        'Tools',
        'Software',
        'Other',
    ];

    const locations = [
        'Storage Room A',
        'Storage Room B',
        'Office Floor 1',
        'Office Floor 2',
        'Warehouse',
        'Reception',
        'Other',
    ];

    return (
        <AppShell>
            <div className="max-w-2xl mx-auto space-y-8">
                {/* Header */}
                <div>
                    <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                        <Link href="/items" className="hover:text-blue-600 transition-colors">Items</Link>
                        <span>/</span>
                        <Link href={`/items/${item.id}`} className="hover:text-blue-600 transition-colors">{item.name}</Link>
                        <span>/</span>
                        <span>Edit</span>
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                        ✏️ Edit Item
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                        Update the details for "{item.name}".
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Item Details</CardTitle>
                        <CardDescription>
                            Modify the information below to update the item.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name */}
                            <div>
                                <Label htmlFor="name">Item Name *</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="mt-1"
                                    placeholder="Enter item name"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-600 mt-1">{errors.name}</p>
                                )}
                            </div>

                            {/* Description */}
                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="mt-1"
                                    placeholder="Describe the item..."
                                    rows={3}
                                />
                                {errors.description && (
                                    <p className="text-sm text-red-600 mt-1">{errors.description}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Category */}
                                <div>
                                    <Label htmlFor="category">Category</Label>
                                    <Select value={data.category} onValueChange={(value) => setData('category', value)}>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem key={category} value={category}>
                                                    {category}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.category && (
                                        <p className="text-sm text-red-600 mt-1">{errors.category}</p>
                                    )}
                                </div>

                                {/* Status */}
                                <div>
                                    <Label htmlFor="status">Status *</Label>
                                    <Select value={data.status} onValueChange={(value) => setData('status', value)}>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="active">✅ Active</SelectItem>
                                            <SelectItem value="inactive">⭕ Inactive</SelectItem>
                                            <SelectItem value="maintenance">🛠️ Maintenance</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && (
                                        <p className="text-sm text-red-600 mt-1">{errors.status}</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Quantity */}
                                <div>
                                    <Label htmlFor="quantity">Quantity *</Label>
                                    <Input
                                        id="quantity"
                                        type="number"
                                        value={data.quantity}
                                        onChange={(e) => setData('quantity', parseInt(e.target.value) || 0)}
                                        className="mt-1"
                                        min="0"
                                        required
                                    />
                                    {errors.quantity && (
                                        <p className="text-sm text-red-600 mt-1">{errors.quantity}</p>
                                    )}
                                </div>

                                {/* Price */}
                                <div>
                                    <Label htmlFor="price">Price per Unit ($)</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        className="mt-1"
                                        placeholder="0.00"
                                        min="0"
                                    />
                                    {errors.price && (
                                        <p className="text-sm text-red-600 mt-1">{errors.price}</p>
                                    )}
                                </div>
                            </div>

                            {/* Location */}
                            <div>
                                <Label htmlFor="location">Location</Label>
                                <Select value={data.location} onValueChange={(value) => setData('location', value)}>
                                    <SelectTrigger className="mt-1">
                                        <SelectValue placeholder="Select location" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {locations.map((location) => (
                                            <SelectItem key={location} value={location}>
                                                {location}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.location && (
                                    <p className="text-sm text-red-600 mt-1">{errors.location}</p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
                                <div className="flex items-center space-x-3">
                                    <Link href={`/items/${item.id}`}>
                                        <Button variant="outline" type="button">
                                            Cancel
                                        </Button>
                                    </Link>
                                    <Link href="/items">
                                        <Button variant="ghost" type="button">
                                            Back to Items
                                        </Button>
                                    </Link>
                                </div>
                                <Button type="submit" disabled={processing} className="flex items-center space-x-2">
                                    {processing ? (
                                        <>
                                            <span className="animate-spin">⏳</span>
                                            <span>Updating...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>💾</span>
                                            <span>Update Item</span>
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppShell>
    );
}