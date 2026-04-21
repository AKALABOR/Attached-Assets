<?php
/**
 * Header template
 * @package HyggeSystem
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
    <div class="container">
        <?php hygge_logo_html(); ?>

        <nav class="main-nav" id="primary-nav">
            <?php
            wp_nav_menu([
                'theme_location' => 'primary',
                'container'      => false,
                'fallback_cb'    => 'hygge_default_menu',
            ]);
            ?>
        </nav>

        <a href="<?php echo esc_url(home_url('/konsultatsiya')); ?>" class="btn btn-primary btn-header">
            <?php _e('Отримати консультацію', 'hygge-system'); ?>
        </a>

        <button class="mobile-menu-toggle" aria-label="Меню" onclick="document.getElementById('primary-nav').classList.toggle('active')">≡</button>
    </div>
</header>

<?php
function hygge_default_menu() {
    echo '<ul>';
    echo '<li><a href="' . esc_url(home_url('/')) . '">Головна</a></li>';
    echo '<li><a href="' . esc_url(home_url('/sap-business-one')) . '">SAP Business One</a></li>';
    echo '<li><a href="' . esc_url(home_url('/poslugy')) . '">Послуги</a></li>';
    echo '<li><a href="' . esc_url(home_url('/blog')) . '">Блог</a></li>';
    echo '<li><a href="' . esc_url(home_url('/kontakty')) . '">Контакти</a></li>';
    echo '</ul>';
}
?>

<main class="site-main">
