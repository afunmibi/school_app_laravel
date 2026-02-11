<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class StudentApprovalController extends Controller
{
    public function index()
    {
        return \Inertia\Inertia::render('Admin/Students/Approve', [
            'pending_students' => \App\Models\PreRegistration::where('status', 'pending')
                ->latest()
                ->get(),
            'available_classes' => ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'] // Centralize this later
        ]);
    }

    public function approve(Request $request, \App\Models\PreRegistration $registration)
    {
        $request->validate([
            'class_assigned' => 'required|string|in:JSS1,JSS2,JSS3,SS1,SS2,SS3',
        ]);

        // Update PreRegistration status
        $registration->update(['status' => 'approved', 'payment_status' => 'paid']);

        // Enable User Account
        $user = \App\Models\User::where('email', $registration->email)->first();
        if ($user) {
            $user->update(['status' => 'active']);
            
            // Assign class to Student profile
            if ($user->student) {
                $user->student->update([
                    'class_assigned' => $request->class_assigned
                ]);
            }
        }

        return redirect()->back()->with('success', 'Student approved and class assigned successfully.');
    }



    public function reject(\App\Models\PreRegistration $registration)
    {
        $registration->update(['status' => 'rejected']);
        
        // Optionally delete user account or deactivate
        
        return redirect()->back()->with('success', 'Student registration rejected.');
    }
}
