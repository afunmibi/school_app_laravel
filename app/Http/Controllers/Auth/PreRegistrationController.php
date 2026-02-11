<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\PreRegistration;
use App\Models\User;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PreRegistrationController extends Controller
{
    public function create()
    {
        return Inertia::render('Auth/PreRegister');
    }

    public function store(Request $request)
    {
        $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'required|string|max:20',
        ]);

        $full_name = $request->full_name;
        $unique_id = strtoupper(substr(preg_replace('/\s+/', '', $full_name), 0, 3)) . rand(1000, 9999);
        $registration_id = 'REG' . rand(10000, 99999);
        $student_id_number = 'SID' . rand(1000, 99999);
        $plain_password = Str::random(8);

        // Create User
        $user = User::create([
            'name' => $full_name,
            'username' => $unique_id,
            'email' => $request->email,
            'phone' => $request->phone,
            'password' => Hash::make($plain_password),
            'role' => 'student',
            'status' => 'pending_payment',
        ]);

        // Create Student Profile
        Student::create([
            'user_id' => $user->id,
            'registration_id' => $registration_id,
            'student_id' => $student_id_number,
            'class_assigned' => null,
        ]);

        // Create PreRegistration Record
        $preReg = PreRegistration::create([
            'full_name' => $full_name,
            'email' => $request->email,
            'phone' => $request->phone,
            'registration_id' => $registration_id,
            'student_id' => $student_id_number,
            'unique_reg_id' => $unique_id,
            'status' => 'pending',
            'payment_amount' => 1000.00,
            'payment_status' => 'pending',
        ]);

        return Inertia::render('Auth/PreRegisterSummary', [
            'credentials' => [
                'registration_id' => $registration_id,
                'student_id' => $student_id_number,
                'unique_id' => $unique_id,
                'temporary_password' => $plain_password,
                'payment_amount' => 1000.00,
            ]
        ]);
    }
}
