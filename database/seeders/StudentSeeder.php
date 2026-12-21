<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class StudentSeeder extends Seeder
{
    /** Password awal semua mahasiswa (hanya untuk demo). */
    private const DEFAULT_PASSWORD = '123';

    /**
     * Mengisi tabel students dari database/data/students.csv (kolom: nim, name).
     * Aman dijalankan berulang: NIM yang sudah ada hanya diperbarui namanya,
     * password yang sudah ada tidak ditimpa.
     */
    public function run(): void
    {
        $path = database_path('data/students.csv');

        if (! is_readable($path)) {
            $this->command?->warn("File $path tidak ditemukan, seeder dilewati.");
            return;
        }

        // Di-hash sekali saja lalu dipakai untuk semua baris (jauh lebih cepat).
        $hash = Hash::make(self::DEFAULT_PASSWORD);
        $now = now();
        $rows = [];

        $handle = fopen($path, 'r');
        fgetcsv($handle); // lewati baris header

        while (($line = fgetcsv($handle)) !== false) {
            if (count($line) < 2 || trim($line[0]) === '') {
                continue;
            }
            $rows[] = [
                'nim' => trim($line[0]),
                'name' => trim($line[1]),
                'password' => $hash,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }
        fclose($handle);

        DB::table('students')->upsert($rows, ['nim'], ['name', 'updated_at']);
    }
}
