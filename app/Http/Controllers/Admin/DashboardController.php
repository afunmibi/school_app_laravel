<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        return \Inertia\Inertia::render('Admin/Dashboard', [
            'stats' => [
                'students_count' => \App\Models\User::where('role', 'student')->count(),
                'teachers_count' => \App\Models\User::where('role', 'teacher')->count(),
                'pending_registrations' => \App\Models\PreRegistration::where('status', 'pending')->count(),
            ]
        ]);
    }
}
