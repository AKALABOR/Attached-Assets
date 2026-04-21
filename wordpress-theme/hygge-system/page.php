<?php
/**
 * Generic page template
 * @package HyggeSystem
 */
get_header();
?>

<?php while (have_posts()): the_post(); ?>
    <section class="page-hero">
        <div class="container"><h1><?php the_title(); ?></h1></div>
    </section>

    <section class="section">
        <div class="container" style="max-width: 800px;">
            <div class="post-content" style="font-size: 1.05rem; line-height: 1.8;">
                <?php the_content(); ?>
            </div>
        </div>
    </section>
<?php endwhile; ?>

<?php get_footer(); ?>
