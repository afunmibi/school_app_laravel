<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */

    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $request->session()->regenerate();

        $user = Auth::user();

        // Enforce role check if provided in request
        if ($request->has('role') && $user->role !== $request->role) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
            return back()->withErrors(['role' => 'Access denied. You are not authorized for this role.']);
        }

        if ($user->isAdmin()) {
            return redirect()->intended(route('admin.dashboard'));
        } elseif ($user->isTeacher()) {
            return redirect()->intended(route('teacher.dashboard'));
        } elseif ($user->isStudent()) {
             // If a student tries to login via the staff portal (accidentally allowed if no role check enforced)
             // We can redirect them or logout. But since we have a dedicated portal, 
             // let's stick to the flow. If they selected "Student" (if option existed) it would work.
             // But for now, students should use the student portal.
             return redirect()->intended(route('student.dashboard'));
        }

        return redirect()->intended(route('dashboard'));
    }

    public function createStudent(): Response
    {
        return Inertia::render('Auth/Student/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    public function storeStudent(LoginRequest $request): RedirectResponse
    {
        $request->authenticate(); // Reuse the same logic for now, verifying credentials

        $request->session()->regenerate();

        $user = Auth::user();

        if (!$user->isStudent()) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
            return back()->withErrors(['email' => 'Only students can login here.']);
        }

        return redirect()->intended(route('student.dashboard'));
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
