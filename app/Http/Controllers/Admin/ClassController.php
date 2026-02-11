<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ClassModel;
use App\Models\Student;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassController extends Controller
{
    public function index()
    {
        $classes = ClassModel::with(['teacher.user', 'students'])
            ->latest()
            ->get();
            
        $teachers = Teacher::with('user')->get();
        $students = Student::with('user')->get();
            
        return Inertia::render('Admin/Classes/Index', [
            'classes' => $classes,
            'teachers' => $teachers,
            'students' => $students,
        ]);
    }
    
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'level' => 'required|string|max:50',
            'section' => 'nullable|string|max:10',
            'capacity' => 'required|integer|min:1',
            'teacher_id' => 'nullable|exists:teachers,id',
        ]);
        
        ClassModel::create($validated);
        
        return redirect()->back()->with('success', 'Class created successfully');
    }
    
    public function update(Request $request, ClassModel $class)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'level' => 'required|string|max:50',
            'section' => 'nullable|string|max:10',
            'capacity' => 'required|integer|min:1',
            'teacher_id' => 'nullable|exists:teachers,id',
        ]);
        
        $class->update($validated);
        
        return redirect()->back()->with('success', 'Class updated successfully');
    }
    
    public function destroy(ClassModel $class)
    {
        $class->delete();
        return redirect()->back()->with('success', 'Class deleted successfully');
    }
    
    public function assignTeacher(Request $request, ClassModel $class)
    {
        $validated = $request->validate([
            'teacher_id' => 'required|exists:teachers,id',
        ]);
        
        $class->update(['teacher_id' => $validated['teacher_id']]);
        
        // Also update teacher's class_assigned field
        $teacher = Teacher::find($validated['teacher_id']);
        $teacher->update(['class_assigned' => $class->name]);
        
        return redirect()->back()->with('success', 'Teacher assigned successfully');
    }
    
    public function assignStudents(Request $request, ClassModel $class)
    {
        $validated = $request->validate([
            'student_ids' => 'required|array',
            'student_ids.*' => 'exists:students,id',
            'academic_year' => 'required|string',
            'term' => 'required|string',
        ]);
        
        $syncData = [];
        foreach ($validated['student_ids'] as $studentId) {
            $syncData[$studentId] = [
                'academic_year' => $validated['academic_year'],
                'term' => $validated['term'],
            ];
        }
        
        $class->students()->syncWithoutDetaching($syncData);
        
        // Update students' class_assigned field
        Student::whereIn('id', $validated['student_ids'])
            ->update(['class_assigned' => $class->name]);
        
        return redirect()->back()->with('success', 'Students assigned successfully');
    }
    
    public function removeStudent(ClassModel $class, Student $student)
    {
        $class->students()->detach($student->id);
        
        // Update student's class_assigned field
        $student->update(['class_assigned' => null]);
        
        return redirect()->back()->with('success', 'Student removed from class');
    }
}
