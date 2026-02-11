<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $student = \Illuminate\Support\Facades\Auth::user();
        
        $profile = $student->student ? $student->student->load('user') : null;
        if ($profile) {
            $profile->name = $student->name; // Attach name directly to profile object for easier frontend access
        }

        return \Inertia\Inertia::render('Dashboard', [
            'student_profile' => $profile,
            'results' => \App\Models\Result::where('student_id', $student->id)->where('status', 'approved')->get(),
            'assignments' => \App\Models\Assignment::where('class_assigned', $student->student ? $student->student->class_assigned : null)->latest()->get(),
        ]);
    }
}
