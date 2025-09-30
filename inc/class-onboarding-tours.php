<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class Onboarding_Tours {
    
    public static function init() {
        // Register assets
        add_action( 'enqueue_block_editor_assets', [ __CLASS__, 'enqueue_editor_assets' ] );
        add_action( 'wp_enqueue_scripts', [ __CLASS__, 'enqueue_frontend_assets' ] );

        // Register block (for managing tours in Gutenberg if you want later)
        add_action( 'init', [ __CLASS__, 'register_block' ] );
    }

    public static function enqueue_editor_assets() {
        wp_enqueue_script(
            'onboarding-tours-editor',
            OBTP_PLUGIN_URL . 'build/index.js',
            [ 'wp-blocks', 'wp-element', 'wp-editor' ],
            OBTP_VERSION
        );

        wp_enqueue_style(
            'onboarding-tours-editor',
            OBTP_PLUGIN_URL . 'build/index.css',
            [],
            OBTP_VERSION
        );
    }

    public static function enqueue_frontend_assets() {
        wp_enqueue_script(
            'onboarding-tours-frontend',
            OBTP_PLUGIN_URL . 'assets/js/onboarding-tours.js',
            [ 'jquery' ],
            OBTP_VERSION,
            true
        );

        wp_enqueue_style(
            'onboarding-tours-style',
            OBTP_PLUGIN_URL . 'assets/css/onboarding-tours.css',
            [],
            OBTP_VERSION
        );
    }

    public static function register_block() {
        register_block_type( OBTP_PLUGIN_DIR . 'build' );
    }
}
