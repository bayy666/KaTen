<?php

namespace Tests\Feature;

use Tests\TestCase;

class StorefrontTest extends TestCase
{
    public function test_mobile_app_shell_renders_for_the_login_screen(): void
    {
        $response = $this->get(route('storefront'));

        $response->assertOk()
            ->assertSee('KanTen — Pesan Makanan Kampus')
            ->assertDontSee('Makanan rumahan')
            ->assertSee('id="app-root"', false);
    }
}
