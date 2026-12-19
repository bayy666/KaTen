<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class DemoSessionController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nim' => ['required', 'string', 'max:24'],
            'password' => ['required', 'string', 'max:128'],
        ]);

        $expectedNim = config('kanten.demo_nim');
        $passwordHash = config('kanten.demo_password_hash');
        $accountName = config('kanten.demo_name');

        if (! is_string($expectedNim) || ! is_string($passwordHash) || ! is_string($accountName)
            || $expectedNim === '' || $passwordHash === '' || $accountName === '') {
            return response()->json([
                'message' => 'Akun demo belum dikonfigurasi di server.',
            ], 503);
        }

        $passwordMatches = Hash::check($validated['password'], $passwordHash);
        $nimMatches = hash_equals($expectedNim, trim($validated['nim']));

        if (! $passwordMatches || ! $nimMatches) {
            throw ValidationException::withMessages([
                'credentials' => ['NIM/NIP atau kata sandi tidak cocok. Periksa kembali, lalu coba lagi.'],
            ]);
        }

        $request->session()->regenerate();

        $user = [
            'nim' => $expectedNim,
            'name' => $accountName,
        ];

        $request->session()->put('kanten_demo_user', $user);

        return response()->json([
            'message' => 'Berhasil masuk.',
            'user' => $user,
        ]);
    }

    public function destroy(Request $request): JsonResponse
    {
        $request->session()->forget('kanten_demo_user');
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Berhasil keluar.',
        ]);
    }
}
