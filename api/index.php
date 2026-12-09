<?php

// Prepare writable /tmp directories on Vercel's read-only filesystem
if (isset($_ENV['VERCEL']) || isset($_SERVER['VERCEL']) || !is_writable(__DIR__ . '/../storage')) {
    $tmpStorage = '/tmp/storage';
    $dirs = [
        '/tmp/bootstrap/cache',
        $tmpStorage . '/app/public',
        $tmpStorage . '/framework/cache/data',
        $tmpStorage . '/framework/sessions',
        $tmpStorage . '/framework/views',
        $tmpStorage . '/logs',
    ];

    foreach ($dirs as $dir) {
        if (!is_dir($dir)) {
            @mkdir($dir, 0777, true);
        }
    }

    $envDefaults = [
        'APP_CONFIG_CACHE' => '/tmp/bootstrap/cache/config.php',
        'APP_EVENTS_CACHE' => '/tmp/bootstrap/cache/events.php',
        'APP_PACKAGES_CACHE' => '/tmp/bootstrap/cache/packages.php',
        'APP_ROUTES_CACHE' => '/tmp/bootstrap/cache/routes.php',
        'APP_SERVICES_CACHE' => '/tmp/bootstrap/cache/services.php',
        'VIEW_COMPILED_PATH' => $tmpStorage . '/framework/views',
        'PUBLIC_DISK_ROOT' => $tmpStorage . '/app/public',
    ];

    foreach ($envDefaults as $key => $value) {
        if (!isset($_ENV[$key]) && !isset($_SERVER[$key])) {
            putenv("{$key}={$value}");
            $_ENV[$key] = $value;
            $_SERVER[$key] = $value;
        }
    }
}

require __DIR__ . '/../public/index.php';
