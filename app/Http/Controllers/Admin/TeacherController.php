<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function index()
    {
        return \Inertia\Inertia::render('Admin/Teachers/Index', [
            'teachers' => \App\Models\User::where('role', 'teacher')->with('teacher')->latest()->get()
        ]);
    }

    public function create()
    {
        return \Inertia\Inertia::render('Admin/Teachers/Create', [
            'available_classes' => ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3']
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'username' => 'required|string|max:255|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string|max:20',
            'qualification' => 'nullable|string|max:255',
            'class_assigned' => 'nullable|string|in:JSS1,JSS2,JSS3,SS1,SS2,SS3',
            'subject_assigned' => 'nullable|string|max:100',
        ]);

        $user = \App\Models\User::create([
            'name' => $request->name,
            'email' => $request->email,
            'username' => $request->username,
            'password' => \Illuminate\Support\Facades\Hash::make($request->password),
            'phone' => $request->phone,
            'role' => 'teacher',
            'status' => 'active',
        ]);

        \App\Models\Teacher::create([
            'user_id' => $user->id,
            'qualification' => $request->qualification,
            'class_assigned' => $request->class_assigned,
            'subject_assigned' => $request->subject_assigned,
        ]);

        return redirect()->route('admin.teachers.index')->with('success', 'Teacher account created successfully.');
    }

    public function edit(\App\Models\User $teacher)
    {
        $teacher->load('teacher');
        return \Inertia\Inertia::render('Admin/Teachers/Edit', [
            'teacher_user' => $teacher,
            'available_classes' => ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3']
        ]);
    }

    public function update(Request $request, \App\Models\User $teacher)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $teacher->id,
            'phone' => 'nullable|string|max:20',
            'qualification' => 'nullable|string|max:255',
            'class_assigned' => 'nullable|string|in:JSS1,JSS2,JSS3,SS1,SS2,SS3',
            'subject_assigned' => 'nullable|string|max:100',
        ]);

        $teacher->update([
            'name' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
        ]);

        $teacher->teacher()->update([
            'qualification' => $request->qualification,
            'class_assigned' => $request->class_assigned,
            'subject_assigned' => $request->subject_assigned,
        ]);

        return redirect()->route('admin.teachers.index')->with('success', 'Teacher updated successfully.');
    }
}
