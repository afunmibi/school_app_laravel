<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ResultApprovalController extends Controller
{
    public function index()
    {
        return \Inertia\Inertia::render('Admin/Results/Approve', [
            'pending_results' => \App\Models\Result::where('status', 'pending')
                ->with(['student', 'teacher'])
                ->latest()
                ->get()
        ]);
    }

    public function approve(\App\Models\Result $result)
    {
        $result->update(['status' => 'approved']);
        return redirect()->back()->with('success', 'Result approved successfully.');
    }

    public function reject(\App\Models\Result $result)
    {
        $result->update(['status' => 'rejected']);
        return redirect()->back()->with('success', 'Result rejected.');
    }
}
