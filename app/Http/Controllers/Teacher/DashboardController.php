<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $teacher = \Illuminate\Support\Facades\Auth::user();
        $class = $teacher->teacher ? $teacher->teacher->class_assigned : null;

        return \Inertia\Inertia::render('Teacher/Dashboard', [
            'class_info' => $class,
            'students' => $class ? \App\Models\Student::where('class_assigned', $class)->with('user')->get() : [],
            'assignments' => \App\Models\Assignment::where('user_id', $teacher->id)->latest()->take(5)->get() ?: [],
        ]);
    }
}
