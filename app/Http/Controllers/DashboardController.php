<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Product;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'totalClients' => Client::count(),
            'totalProducts' => Product::count(),
            'totalStock' => Product::sum('stock'),
        ]);
    }
}