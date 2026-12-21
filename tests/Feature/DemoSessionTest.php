<?php

namespace Tests\Feature;

use App\Models\Student;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class DemoSessionTest extends TestCase
{
    use RefreshDatabase;

    public function test_valid_demo_credentials_start_a_session(): void
    {
        $this->createStudent();

        $response = $this->postJson(route('demo.login'), [
            'nim' => '26100000000',
            'password' => 'test-password',
        ]);

        $response->assertOk()
            ->assertJsonPath('user.nim', '26100000000')
            ->assertJsonPath('user.name', 'Contoh Pengguna')
            ->assertJsonPath('csrfToken', $this->app['session.store']->token())
            ->assertSessionHas('kanten_demo_user', [
                'nim' => '26100000000',
                'name' => 'Contoh Pengguna',
            ]);
    }

    public function test_invalid_demo_credentials_are_rejected_without_starting_a_session(): void
    {
        $this->createStudent();

        $response = $this->postJson(route('demo.login'), [
            'nim' => '26100000000',
            'password' => 'wrong-password',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors('credentials')
            ->assertSessionMissing('kanten_demo_user');
    }

    public function test_missing_login_fields_are_rejected(): void
    {
        $response = $this->postJson(route('demo.login'), []);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['nim', 'password'])
            ->assertSessionMissing('kanten_demo_user');
    }

    public function test_logout_invalidates_the_demo_session(): void
    {
        $response = $this->withSession([
            'kanten_demo_user' => [
                'nim' => '26100000000',
                'name' => 'Contoh Pengguna',
            ],
        ])->postJson(route('demo.logout'));

        $response->assertOk()
            ->assertJsonPath('csrfToken', $this->app['session.store']->token())
            ->assertSessionMissing('kanten_demo_user');
    }

    public function test_login_attempts_are_rate_limited(): void
    {
        $this->createStudent();

        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->postJson(route('demo.login'), [
                'nim' => '26100000000',
                'password' => 'wrong-password',
            ]);
        }

        $response = $this->postJson(route('demo.login'), [
            'nim' => '26100000000',
            'password' => 'wrong-password',
        ]);

        $response->assertTooManyRequests();
    }

    private function createStudent(): Student
    {
        return Student::create([
            'nim' => '26100000000',
            'name' => 'Contoh Pengguna',
            'password' => Hash::make('test-password'),
        ]);
    }
}
