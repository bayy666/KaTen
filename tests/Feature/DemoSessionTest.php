<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class DemoSessionTest extends TestCase
{
    public function test_valid_demo_credentials_start_a_session(): void
    {
        config()->set('kanten.demo_nim', '26100000000');
        config()->set('kanten.demo_password_hash', Hash::make('test-password'));
        config()->set('kanten.demo_name', 'Contoh Pengguna');

        $response = $this->postJson(route('demo.login'), [
            'nim' => '26100000000',
            'password' => 'test-password',
        ]);

        $response->assertOk()
            ->assertJsonPath('user.nim', '26100000000')
            ->assertJsonPath('user.name', 'Contoh Pengguna')
            ->assertSessionHas('kanten_demo_user', [
                'nim' => '26100000000',
                'name' => 'Contoh Pengguna',
            ]);
    }

    public function test_invalid_demo_credentials_are_rejected_without_starting_a_session(): void
    {
        config()->set('kanten.demo_nim', '26100000000');
        config()->set('kanten.demo_password_hash', Hash::make('test-password'));
        config()->set('kanten.demo_name', 'Contoh Pengguna');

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
            ->assertSessionMissing('kanten_demo_user');
    }

    public function test_login_attempts_are_rate_limited(): void
    {
        config()->set('kanten.demo_nim', '26100000000');
        config()->set('kanten.demo_password_hash', Hash::make('test-password'));
        config()->set('kanten.demo_name', 'Contoh Pengguna');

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
}
