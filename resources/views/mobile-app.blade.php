<!DOCTYPE html>
<html lang="id">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
        <meta name="theme-color" content="#f5f2eb">
        <meta name="description" content="KanTen, pesan makanan dari warung kampus dengan mudah.">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <title>KanTen — Pesan Makanan Kampus</title>
        @fonts
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>
    <body>
        <main
            class="mobile-app"
            id="app-root"
            data-authenticated="{{ session()->has('kanten_demo_user') ? 'true' : 'false' }}"
            data-user-name="{{ session('kanten_demo_user.name', '') }}"
            data-user-nim="{{ session('kanten_demo_user.nim', '') }}"
        ></main>
        <div class="toast-region" id="toast-region" role="status" aria-live="polite"></div>
    </body>
</html>
