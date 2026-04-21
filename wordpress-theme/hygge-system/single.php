<?php
/**
 * Single post template
 * @package HyggeSystem
 */
get_header();
?>

<article class="single-post">
    <?php while (have_posts()): the_post(); ?>
        <section class="page-hero">
            <div class="container" style="max-width: 800px;">
                <div style="color: var(--color-accent); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 16px;">
                    <?php echo get_the_date(); ?> · <?php echo esc_html(get_the_author()); ?>
                </div>
                <h1><?php the_title(); ?></h1>
            </div>
        </section>

        <?php if (has_post_thumbnail()): ?>
            <div style="max-width: 1100px; margin: -48px auto 0; padding: 0 24px; position: relative; z-index: 5;">
                <?php the_post_thumbnail('large', ['style' => 'width:100%; border-radius: var(--radius); box-shadow: 0 20px 40px rgba(0,0,0,0.15);']); ?>
            </div>
        <?php endif; ?>

        <section class="section">
            <div class="container" style="max-width: 760px;">
                <div class="post-content" style="font-size: 1.075rem; line-height: 1.8;">
                    <?php the_content(); ?>
                </div>

                <?php if (get_the_tags()): ?>
                    <div style="margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--color-border);">
                        <strong><?php _e('Теги:', 'hygge-system'); ?></strong>
                        <?php the_tags('', ', '); ?>
                    </div>
                <?php endif; ?>

                <div style="margin-top: 48px; padding: 32px; background: var(--color-bg-muted); border-radius: var(--radius); text-align: center;">
                    <h3><?php _e('Цікавить впровадження SAP B1?', 'hygge-system'); ?></h3>
                    <p class="text-muted" style="margin: 8px 0 16px;"><?php _e('Замовте безкоштовну консультацію — обговоримо ваш проект.', 'hygge-system'); ?></p>
                    <a href="<?php echo esc_url(home_url('/konsultatsiya')); ?>" class="btn btn-primary"><?php _e('Отримати консультацію', 'hygge-system'); ?></a>
                </div>

                <?php if (comments_open() || get_comments_number()) comments_template(); ?>
            </div>
        </section>
    <?php endwhile; ?>
</article>

<?php get_footer(); ?>
