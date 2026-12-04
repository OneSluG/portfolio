<?php

function theme_enqueue_vite_assets() {
    $dev_server  = 'http://localhost:5173';
    $entry_point = 'src/js/scripts.js'; // Должен совпадать с input в vite.config.js
    $is_dev      = false;

    // Проверяем, запущен ли dev-сервер Vite на порту 5173
    $handle = @fsockopen('localhost', 5173, $errno, $errstr, 0.1);
    if ($handle) {
        $is_dev = true;
        fclose($handle);
    }

    if ($is_dev) {
        // Режим разработки (HMR)
        wp_enqueue_script('vite-client', $dev_server . '/@vite/client', [], null, true);
        wp_enqueue_script('theme-main', $dev_server . '/' . $entry_point, [], null, true);
    } else {
        // Продакшн-режим: читаем манифест из папки dist
        $manifest_path = get_template_directory() . '/dist/.vite/manifest.json';

        if (file_exists($manifest_path)) {
            $manifest = json_decode(file_get_contents($manifest_path), true);
            $entry    = $manifest[$entry_point] ?? null;

            if ($entry) {
                // 1. Подключаем собранный JS-файл
                if (!empty($entry['file'])) {
                    wp_enqueue_script(
                        'theme-main',
                        get_template_directory_uri() . '/dist/' . $entry['file'],
                        [],
                        null,
                        true
                    );
                }

                // 2. Подключаем собранные CSS-файлы
                if (!empty($entry['css'])) {
                    foreach ($entry['css'] as $index => $css_file) {
                        wp_enqueue_style(
                            'theme-style-' . $index,
                            get_template_directory_uri() . '/dist/' . $css_file,
                            [],
                            null
                        );
                    }
                }
            }
        }
    }
}
add_action('wp_enqueue_scripts', 'theme_enqueue_vite_assets');

// Добавляем атрибут type="module" для скриптов Vite
add_filter('script_loader_tag', function ($tag, $handle, $src) {
    if (in_array($handle, ['vite-client', 'theme-main'], true)) {
        return '<script type="module" src="' . esc_url($src) . '"></script>';
    }
    return $tag;
}, 10, 3);

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
});

