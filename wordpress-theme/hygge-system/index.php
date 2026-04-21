<?php
/**
 * Main fallback template / Blog index
 * @package HyggeSystem
 */
get_header();
?>

<section class="page-hero">
    <div class="container">
        <h1><?php _e('Блог та експертиза', 'hygge-system'); ?></h1>
        <p><?php _e('Статті про ERP-системи, цифрову трансформацію бізнесу та автоматизацію процесів.', 'hygge-system'); ?></p>
    </div>
</section>

<section class="section">
    <div class="container">
        <?php if (have_posts()): ?>
            <div class="blog-grid">
                <?php while (have_posts()): the_post(); ?>
                    <article class="post-card">
                        <?php if (has_post_thumbnail()): ?>
                            <a href="<?php the_permalink(); ?>"><div class="post-card-image" style="background-image: url('<?php the_post_thumbnail_url('medium_large'); ?>'); background-size: cover; background-position: center;"></div></a>
                        <?php else: ?>
                            <div class="post-card-image" style="background: linear-gradient(135deg, var(--color-bg-dark), var(--color-accent));"></div>
                        <?php endif; ?>
                        <div class="post-card-content">
                            <div class="post-card-meta"><?php echo get_the_date(); ?> · <?php echo esc_html(get_the_author()); ?></div>
                            <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                            <p class="text-muted"><?php echo wp_trim_words(get_the_excerpt(), 22); ?></p>
                            <a href="<?php the_permalink(); ?>" style="display:inline-block; margin-top:12px; font-weight:600;"><?php _e('Читати →', 'hygge-system'); ?></a>
                        </div>
                    </article>
                <?php endwhile; ?>
            </div>

            <div style="margin-top: 48px; text-align:center;">
                <?php
                the_posts_pagination([
                    'prev_text' => '←',
                    'next_text' => '→',
                ]);
                ?>
            </div>
        <?php else: ?>
            <div class="text-center">
                <h3><?php _e('Поки що немає публікацій', 'hygge-system'); ?></h3>
                <p class="text-muted" style="margin-top: 12px;"><?php _e('Скоро тут з\'являться корисні статті про ERP-системи.', 'hygge-system'); ?></p>
            </div>
        <?php endif; ?>
    </div>
</section>

<?php get_footer(); ?>
