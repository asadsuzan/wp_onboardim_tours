<?php
/**
 * Plugin Name: Onboarding Tours
 * Description: A guided tour plugin to help users understand website freatures vissually.
 * Version: 1.0.0
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain:  onboarding-tours
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'OBTP_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.0' );
define( 'OBTP_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'OBTP_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );


// if( !class_exists( 'PREFIXPlugin' ) ){
// 	class PREFIXPlugin{
// 		function __construct(){
// 			add_action( 'init', [ $this, 'onInit' ] );
// 		}

// 		function onInit(){
// 			register_block_type( __DIR__ . '/build' );

// 		}
// 	}
// 	new PREFIXPlugin();
// }



// Includes
require_once OBTP_PLUGIN_DIR . 'inc/class-onboarding-tours.php';

// Init
add_action( 'plugins_loaded', [ 'Onboarding_Tours', 'init' ] );