<?php
/**
 * Plugin Name: CGR Scoring & Morality Warnings Block
 * Description: A custom Gutenberg block for CGR's Scoring and Morality/Parental Warnings fields.
 * Version: 2026.1
 * Author: Catoons & Claude
 */

function morality_warnings_block_assets() {
    wp_register_script(
        'morality-warnings-block-editor',
        plugins_url('block.js', __FILE__),
        ['wp-blocks', 'wp-element', 'wp-block-editor'],
        filemtime(plugin_dir_path(__FILE__) . 'block.js')
    );

    // Loaded on the front end and in the editor.
    wp_register_style(
        'morality-warnings-block-style',
        plugins_url('style.css', __FILE__),
        [],
        filemtime(plugin_dir_path(__FILE__) . 'style.css')
    );

    register_block_type('custom/morality-warnings-block', [
        'editor_script' => 'morality-warnings-block-editor',
        'style'         => 'morality-warnings-block-style',
    ]);
}
add_action('init', 'morality_warnings_block_assets');
