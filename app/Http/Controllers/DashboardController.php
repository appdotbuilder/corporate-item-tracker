<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index()
    {
        $totalItems = Item::count();
        $activeItems = Item::where('status', 'active')->count();
        $lowStockItems = Item::where('quantity', '<=', 5)->count();
        $maintenanceItems = Item::where('status', 'maintenance')->count();
        
        $recentItems = Item::with('creator')
            ->latest()
            ->take(5)
            ->get();
            
        $stats = [
            'totalItems' => $totalItems,
            'activeItems' => $activeItems,
            'lowStockItems' => $lowStockItems,
            'maintenanceItems' => $maintenanceItems,
        ];
        
        // Admin-only stats
        if (auth()->user()->isAdmin()) {
            $stats['totalUsers'] = User::count();
            $stats['adminUsers'] = User::where('role', 'admin')->count();
        }
        
        return Inertia::render('dashboard', [
            'stats' => $stats,
            'recentItems' => $recentItems,
        ]);
    }
}