<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin
        \App\Models\User::create([
            'name' => 'School Administrator',
            'username' => 'admin',
            'email' => 'admin@school.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
            'role' => 'admin',
            'status' => 'active',
        ]);

        // Teacher
        $teacher = \App\Models\User::create([
            'name' => 'John Doe (Teacher)',
            'username' => 'teacher1',
            'email' => 'teacher@school.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
            'role' => 'teacher',
            'status' => 'active',
        ]);

        \App\Models\Teacher::create([
            'user_id' => $teacher->id,
            'qualification' => 'B.Ed Mathematics',
            'class_assigned' => 'Basic 1',
            'subject_assigned' => 'Mathematics',
        ]);

        // Student
        $student = \App\Models\User::create([
            'name' => 'Jane Smith (Student)',
            'username' => 'RUK1234',
            'email' => 'student@school.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
            'role' => 'student',
            'status' => 'active',
        ]);

        \App\Models\Student::create([
            'user_id' => $student->id,
            'student_id' => 'SID99999',
            'student_id_number' => '12345',
            'class_assigned' => 'Basic 1',
        ]);
    }
}
