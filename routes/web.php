<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});



Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Role-based Routes
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');
    Route::get('/teachers', [\App\Http\Controllers\Admin\TeacherController::class, 'index'])->name('teachers.index');
    Route::get('/teachers/create', [\App\Http\Controllers\Admin\TeacherController::class, 'create'])->name('teachers.create');
    Route::post('/teachers', [\App\Http\Controllers\Admin\TeacherController::class, 'store'])->name('teachers.store');
    Route::get('/students/approve', [\App\Http\Controllers\Admin\StudentApprovalController::class, 'index'])->name('students.approve');
    Route::post('/students/approve/{registration}', [\App\Http\Controllers\Admin\StudentApprovalController::class, 'approve'])->name('students.approve.post');
    Route::post('/students/reject/{registration}', [\App\Http\Controllers\Admin\StudentApprovalController::class, 'reject'])->name('students.reject.post');

    Route::get('/results/approve', [\App\Http\Controllers\Admin\ResultApprovalController::class, 'index'])->name('results.approve');
    Route::post('/results/approve/{result}', [\App\Http\Controllers\Admin\ResultApprovalController::class, 'approve'])->name('results.approve.post');
    Route::post('/results/reject/{result}', [\App\Http\Controllers\Admin\ResultApprovalController::class, 'reject'])->name('results.reject.post');
    
    // Class Management Routes
    Route::get('/classes', [\App\Http\Controllers\Admin\ClassController::class, 'index'])->name('classes.index');
    Route::post('/classes', [\App\Http\Controllers\Admin\ClassController::class, 'store'])->name('classes.store');
    Route::put('/classes/{class}', [\App\Http\Controllers\Admin\ClassController::class, 'update'])->name('classes.update');
    Route::delete('/classes/{class}', [\App\Http\Controllers\Admin\ClassController::class, 'destroy'])->name('classes.destroy');
    Route::post('/classes/{class}/assign-teacher', [\App\Http\Controllers\Admin\ClassController::class, 'assignTeacher'])->name('classes.assign-teacher');
    Route::post('/classes/{class}/assign-students', [\App\Http\Controllers\Admin\ClassController::class, 'assignStudents'])->name('classes.assign-students');
    Route::delete('/classes/{class}/students/{student}', [\App\Http\Controllers\Admin\ClassController::class, 'removeStudent'])->name('classes.remove-student');
});

Route::middleware(['auth', 'role:teacher'])->prefix('teacher')->name('teacher.')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\Teacher\DashboardController::class, 'index'])->name('dashboard');
    Route::get('/scores', [\App\Http\Controllers\Teacher\ScoreController::class, 'index'])->name('scores.index');
    Route::post('/scores', [\App\Http\Controllers\Teacher\ScoreController::class, 'store'])->name('scores.store');
    Route::get('/assignments', [\App\Http\Controllers\Teacher\AssignmentController::class, 'index'])->name('assignments.index');
    Route::get('/attendance', [\App\Http\Controllers\Teacher\AttendanceController::class, 'index'])->name('attendance.index');
});

Route::middleware(['auth', 'role:student'])->prefix('student')->name('student.')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\Student\DashboardController::class, 'index'])->name('dashboard');
    Route::get('/results', [\App\Http\Controllers\Student\ResultController::class, 'index'])->name('results.index');
    Route::get('/homework', [\App\Http\Controllers\Student\HomeworkController::class, 'index'])->name('homework.index');
    Route::get('/id-card', [\App\Http\Controllers\Student\IDCardController::class, 'index'])->name('id_card');
});

require __DIR__.'/auth.php';
