<?php
/**
 * Hygge System theme functions
 *
 * @package HyggeSystem
 */

if (!defined('ABSPATH')) exit;

define('HYGGE_VERSION', '1.0.0');

/**
 * Theme setup
 */
function hygge_setup() {
    load_theme_textdomain('hygge-system', get_template_directory() . '/languages');

    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('automatic-feed-links');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption']);
    add_theme_support('custom-logo', [
        'height'      => 60,
        'width'       => 200,
        'flex-height' => true,
        'flex-width'  => true,
    ]);
    add_theme_support('responsive-embeds');
    add_theme_support('align-wide');

    register_nav_menus([
        'primary' => __('Головне меню', 'hygge-system'),
        'footer'  => __('Меню футера', 'hygge-system'),
    ]);
}
add_action('after_setup_theme', 'hygge_setup');

/**
 * Enqueue styles & scripts
 */
function hygge_enqueue_assets() {
    // Google Fonts: Inter
    wp_enqueue_style(
        'hygge-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
        [],
        null
    );

    wp_enqueue_style('hygge-style', get_stylesheet_uri(), [], HYGGE_VERSION);

    wp_enqueue_script('hygge-main', get_template_directory_uri() . '/assets/js/main.js', [], HYGGE_VERSION, true);
}
add_action('wp_enqueue_scripts', 'hygge_enqueue_assets');

/**
 * Widget areas
 */
function hygge_widgets_init() {
    register_sidebar([
        'name'          => __('Футер — колонка 1', 'hygge-system'),
        'id'            => 'footer-1',
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4>',
        'after_title'   => '</h4>',
    ]);
    register_sidebar([
        'name'          => __('Футер — колонка 2', 'hygge-system'),
        'id'            => 'footer-2',
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4>',
        'after_title'   => '</h4>',
    ]);
    register_sidebar([
        'name'          => __('Футер — колонка 3', 'hygge-system'),
        'id'            => 'footer-3',
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4>',
        'after_title'   => '</h4>',
    ]);
}
add_action('widgets_init', 'hygge_widgets_init');

/**
 * Handle consultation form submission (saves to DB + admin email)
 */
function hygge_handle_consultation_form() {
    if (!isset($_POST['hygge_form_nonce']) || !wp_verify_nonce($_POST['hygge_form_nonce'], 'hygge_consultation')) {
        wp_redirect(add_query_arg('form', 'error', wp_get_referer()));
        exit;
    }

    $name    = sanitize_text_field($_POST['name'] ?? '');
    $contact = sanitize_text_field($_POST['contact'] ?? '');
    $message = sanitize_textarea_field($_POST['message'] ?? '');

    if (empty($name) || empty($contact)) {
        wp_redirect(add_query_arg('form', 'incomplete', wp_get_referer()));
        exit;
    }

    // Save as Custom Post Type entry
    wp_insert_post([
        'post_type'   => 'hygge_lead',
        'post_title'  => $name . ' — ' . current_time('Y-m-d H:i'),
        'post_status' => 'private',
        'meta_input'  => [
            '_lead_name'    => $name,
            '_lead_contact' => $contact,
            '_lead_message' => $message,
        ],
    ]);

    // Email notification
    $admin_email = get_option('admin_email');
    $subject     = 'Нова заявка на консультацію — ' . get_bloginfo('name');
    $body        = "Ім'я: {$name}\nКонтакт: {$contact}\n\nПовідомлення:\n{$message}";
    wp_mail($admin_email, $subject, $body);

    wp_redirect(add_query_arg('form', 'success', wp_get_referer()));
    exit;
}
add_action('admin_post_nopriv_hygge_consultation', 'hygge_handle_consultation_form');
add_action('admin_post_hygge_consultation', 'hygge_handle_consultation_form');

/**
 * Register Lead CPT
 */
function hygge_register_cpts() {
    register_post_type('hygge_lead', [
        'labels' => [
            'name'          => __('Заявки', 'hygge-system'),
            'singular_name' => __('Заявка', 'hygge-system'),
        ],
        'public'      => false,
        'show_ui'     => true,
        'show_in_menu' => true,
        'menu_icon'   => 'dashicons-email-alt',
        'supports'    => ['title', 'custom-fields'],
        'capability_type' => 'post',
    ]);
}
add_action('init', 'hygge_register_cpts');

/**
 * Show lead meta in admin
 */
function hygge_lead_meta_box() {
    add_meta_box('hygge_lead_details', __('Деталі заявки', 'hygge-system'), 'hygge_lead_meta_html', 'hygge_lead', 'normal');
}
add_action('add_meta_boxes', 'hygge_lead_meta_box');

function hygge_lead_meta_html($post) {
    $name    = get_post_meta($post->ID, '_lead_name', true);
    $contact = get_post_meta($post->ID, '_lead_contact', true);
    $message = get_post_meta($post->ID, '_lead_message', true);
    echo '<p><strong>Ім\'я:</strong> ' . esc_html($name) . '</p>';
    echo '<p><strong>Контакт:</strong> ' . esc_html($contact) . '</p>';
    echo '<p><strong>Повідомлення:</strong><br>' . nl2br(esc_html($message)) . '</p>';
}

/**
 * Helper: get logo or default
 */
function hygge_logo_html() {
    if (has_custom_logo()) {
        the_custom_logo();
    } else {
        echo '<a href="' . esc_url(home_url('/')) . '" class="site-logo">';
        echo '<span class="site-logo-mark">H</span><span>' . get_bloginfo('name') . '</span>';
        echo '</a>';
    }
}
