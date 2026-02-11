<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ScoreController extends Controller
{
    public function index()
    {
        $teacher = \Illuminate\Support\Facades\Auth::user();
        $class_assigned = $teacher->teacher->class_assigned;

        return \Inertia\Inertia::render('Teacher/Scores/Index', [
            'class_info' => $class_assigned,
            'students' => \App\Models\Student::where('class_assigned', $class_assigned)
                ->with('user')
                ->get(),
            'subjects' => ['Mathematics', 'English', 'Science', 'Social Studies', 'ICT'] // Example subjects
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'student_id' => 'required|exists:users,id',
            'subject' => 'required|string',
            'ca_score' => 'required|numeric|min:0|max:40',
            'exam_score' => 'required|numeric|min:0|max:60',
            'term' => 'required|string',
            'session' => 'required|string',
        ]);

        \App\Models\Result::updateOrCreate(
            [
                'student_id' => $request->student_id,
                'subject' => $request->subject,
                'term' => $request->term,
                'session' => $request->session,
            ],
            [
                'teacher_id' => \Illuminate\Support\Facades\Auth::id(),
                'ca_score' => $request->ca_score,
                'exam_score' => $request->exam_score,
                'class_assigned' => $request->class_assigned,
                'status' => 'pending',
            ]
        );

        return redirect()->route('teacher.scores.index')->with('success', 'Score recorded successfully.');
    }
}
