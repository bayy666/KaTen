<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class DemoSessionController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'nim' => ['required', 'string', 'max:24'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        $student = Student::where('nim', trim($data['nim']))->first();

        // Pesan error sengaja dibuat sama agar NIM yang terdaftar tidak bisa ditebak.
        if (! $student || ! Hash::check($data['password'], $student->password)) {
            return response()->json([
                'message' => 'NIM/NIP atau kata sandi tidak cocok.',
                'errors' => ['credentials' => ['NIM/NIP atau kata sandi tidak cocok.']],
            ], 422);
        }

        $request->session()->regenerate();
        $request->session()->put('kanten_demo_user', [
            'nim' => $student->nim,
            'name' => $student->name,
        ]);

        return response()->json([
            'user' => [
                'nim' => $student->nim,
                'name' => $student->name,
            ],
            'csrfToken' => csrf_token(),
        ]);
    }

    public function destroy(Request $request): JsonResponse
    {
        $request->session()->forget('kanten_demo_user');
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Berhasil keluar.',
            'csrfToken' => csrf_token(),
        ]);
    }
}
