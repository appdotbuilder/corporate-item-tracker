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
    role: string;
    created_at: string;
}

interface PaginatedUsers {
    data: User[];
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
    users: PaginatedUsers;
    [key: string]: unknown;
}

export default function UsersIndex({ users }: Props) {
    const handleDelete = (user: User) => {
        if (confirm(`Are you sure you want to delete user "${user.name}"?`)) {
            router.delete(`/users/${user.id}`);
        }
    };

    return (
        <AppShell>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                            👥 User Management
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-1">
                            Manage system users and their roles ({users.total} total)
                        </p>
                    </div>
                    <Link href="/users/create">
                        <Button className="flex items-center space-x-2">
                            <span>➕</span>
                            <span>Add User</span>
                        </Button>
                    </Link>
                </div>

                {/* Users Grid */}
                {users.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {users.data.map((user) => (
                            <Card key={user.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <CardTitle className="text-lg leading-tight flex items-center space-x-2">
                                                <span>{user.role === 'admin' ? '👑' : '👤'}</span>
                                                <Link 
                                                    href={`/users/${user.id}`}
                                                    className="hover:text-blue-600 transition-colors"
                                                >
                                                    {user.name}
                                                </Link>
                                            </CardTitle>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                                {user.email}
                                            </p>
                                        </div>
                                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                                            {user.role === 'admin' ? '👑 Admin' : '👤 User'}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {/* User Info */}
                                    <div className="text-sm">
                                        <span className="text-slate-500 dark:text-slate-400">Member since</span>
                                        <div className="font-medium">
                                            📅 {new Date(user.created_at).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center space-x-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                                        <Link href={`/users/${user.id}`} className="flex-1">
                                            <Button variant="outline" size="sm" className="w-full">
                                                View Profile
                                            </Button>
                                        </Link>
                                        <Button 
                                            variant="outline" 
                                            size="sm"
                                            onClick={() => handleDelete(user)}
                                            className="text-red-600 hover:text-red-700"
                                            disabled={user.role === 'admin'}
                                        >
                                            🗑️
                                        </Button>
                                    </div>
                                    
                                    {user.role === 'admin' && (
                                        <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                                            Admin users cannot be deleted
                                        </p>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="text-center py-16">
                            <span className="text-6xl mb-4 block">👥</span>
                            <h3 className="text-xl font-semibold mb-2">No users found</h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">
                                Start by adding the first user to your system.
                            </p>
                            <Link href="/users/create">
                                <Button>Add Your First User</Button>
                            </Link>
                        </CardContent>
                    </Card>
                )}

                {/* Pagination */}
                {users.last_page > 1 && (
                    <div className="flex justify-center">
                        <div className="flex items-center space-x-2">
                            {users.links.map((link, index) => (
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