import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link, router } from '@inertiajs/react';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
    updated_at: string;
}

interface Props {
    user: User;
    itemsCount: number;
    [key: string]: unknown;
}

export default function ShowUser({ user, itemsCount }: Props) {
    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete user "${user.name}"?`)) {
            router.delete(`/users/${user.id}`);
        }
    };

    return (
        <AppShell>
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 mb-2">
                            <Link href="/users" className="hover:text-blue-600 transition-colors">Users</Link>
                            <span>/</span>
                            <span>{user.name}</span>
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center space-x-3">
                            <span>{user.role === 'admin' ? '👑' : '👤'}</span>
                            <span>{user.name}</span>
                        </h1>
                        <div className="flex items-center space-x-3">
                            <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-sm">
                                {user.role === 'admin' ? '👑 Administrator' : '👤 User'}
                            </Badge>
                            <span className="text-slate-600 dark:text-slate-400">
                                📧 {user.email}
                            </span>
                        </div>
                    </div>
                    
                    {user.role !== 'admin' && (
                        <Button 
                            variant="outline" 
                            onClick={handleDelete}
                            className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                        >
                            🗑️ Delete User
                        </Button>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* User Stats */}
                        <Card>
                            <CardHeader>
                                <CardTitle>📊 Activity Overview</CardTitle>
                                <CardDescription>
                                    Summary of {user.name}'s activity in the system
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Items Created</span>
                                        <div className="text-3xl font-bold text-blue-600 mt-1 flex items-center">
                                            {itemsCount}
                                            <span className="ml-2">📦</span>
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                            Total items added to inventory
                                        </p>
                                    </div>

                                    <div>
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Account Type</span>
                                        <div className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1 flex items-center">
                                            {user.role === 'admin' ? '👑 Administrator' : '👤 Standard User'}
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                            {user.role === 'admin' 
                                                ? 'Full system access and user management' 
                                                : 'Can create and manage inventory items'
                                            }
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Permissions */}
                        <Card>
                            <CardHeader>
                                <CardTitle>🔐 Permissions & Access</CardTitle>
                                <CardDescription>
                                    What {user.name} can do in the system
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <span className="text-green-600">✅</span>
                                        <span>View and search all inventory items</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-green-600">✅</span>
                                        <span>Create new inventory items</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-green-600">✅</span>
                                        <span>Edit and update existing items</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-green-600">✅</span>
                                        <span>Delete inventory items</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-green-600">✅</span>
                                        <span>View analytics and reports</span>
                                    </div>
                                    
                                    {user.role === 'admin' && (
                                        <>
                                            <div className="border-t border-slate-200 dark:border-slate-700 my-3 pt-3">
                                                <p className="text-sm font-medium text-blue-600 mb-2">👑 Admin-only permissions:</p>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <span className="text-blue-600">✅</span>
                                                <span>Create new user accounts</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <span className="text-blue-600">✅</span>
                                                <span>View and manage all users</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <span className="text-blue-600">✅</span>
                                                <span>Delete user accounts</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <span className="text-blue-600">✅</span>
                                                <span>Access system administration</span>
                                            </div>
                                        </>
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
                                <Link href="/users" className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        👥 Back to Users
                                    </Button>
                                </Link>
                                <Link href="/users/create" className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        ➕ Add Another User
                                    </Button>
                                </Link>
                                <Link href="/items" className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        📦 View All Items
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>

                        {/* Account Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>ℹ️ Account Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Full Name</span>
                                    <div className="font-medium text-slate-900 dark:text-slate-100">
                                        {user.name}
                                    </div>
                                </div>

                                <div>
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Email Address</span>
                                    <div className="font-medium text-slate-900 dark:text-slate-100">
                                        📧 {user.email}
                                    </div>
                                </div>

                                <div>
                                    <span className="text-sm text-slate-500 dark:text-slate-400">Account Created</span>
                                    <div className="font-medium text-slate-900 dark:text-slate-100">
                                        📅 {new Date(user.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </div>
                                    <div className="text-sm text-slate-500 dark:text-slate-400">
                                        {new Date(user.created_at).toLocaleTimeString()}
                                    </div>
                                </div>

                                {user.created_at !== user.updated_at && (
                                    <div>
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Last Updated</span>
                                        <div className="font-medium text-slate-900 dark:text-slate-100">
                                            📅 {new Date(user.updated_at).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </div>
                                        <div className="text-sm text-slate-500 dark:text-slate-400">
                                            {new Date(user.updated_at).toLocaleTimeString()}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Delete Warning */}
                        {user.role !== 'admin' && (
                            <Card className="border-red-200 dark:border-red-800">
                                <CardHeader>
                                    <CardTitle className="text-red-700 dark:text-red-400">⚠️ Danger Zone</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-red-600 dark:text-red-400 mb-4">
                                        Deleting this user will permanently remove their account. This action cannot be undone.
                                    </p>
                                    <Button 
                                        variant="outline" 
                                        onClick={handleDelete}
                                        className="w-full text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                                    >
                                        🗑️ Delete User Account
                                    </Button>
                                </CardContent>
                            </Card>
                        )}

                        {user.role === 'admin' && (
                            <Card className="border-blue-200 dark:border-blue-800">
                                <CardHeader>
                                    <CardTitle className="text-blue-700 dark:text-blue-400">🛡️ Protected Account</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-blue-600 dark:text-blue-400">
                                        Administrator accounts cannot be deleted to maintain system security and access.
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AppShell>
    );
}