<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class IDCardController extends Controller
{
    public function index()
    {
        $student = \Illuminate\Support\Facades\Auth::user();
        return \Inertia\Inertia::render('Student/IDCard', [
            'student' => $student->student ? $student->student->load('user') : null
        ]);
    }
}
