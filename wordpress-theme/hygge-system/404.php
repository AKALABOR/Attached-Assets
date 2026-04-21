<?php
/**
 * 404 template
 * @package HyggeSystem
 */
get_header();
?>

<section class="section text-center" style="padding: 120px 0;">
    <div class="container">
        <div style="font-size: 8rem; font-weight: 800; color: var(--color-accent); line-height: 1;">404</div>
        <h1 style="margin-top: 24px;"><?php _e('Сторінку не знайдено', 'hygge-system'); ?></h1>
        <p class="lead"><?php _e('Можливо, сторінка переїхала або була видалена.', 'hygge-system'); ?></p>
        <a href="<?php echo esc_url(home_url('/')); ?>" class="btn btn-primary btn-lg" style="margin-top: 24px;">
            <?php _e('На головну', 'hygge-system'); ?>
        </a>
    </div>
</section>

<?php get_footer(); ?>
