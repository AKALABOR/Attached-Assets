<?php
/**
 * Template Name: Консультація
 * @package HyggeSystem
 */
get_header();
?>

<section class="page-hero">
    <div class="container">
        <h1><?php _e('Безкоштовна консультація', 'hygge-system'); ?></h1>
        <p><?php _e('Залиште заявку — наш експерт зв\'яжеться з вами протягом 24 годин і допоможе підібрати оптимальне рішення для вашого бізнесу.', 'hygge-system'); ?></p>
    </div>
</section>

<section class="section">
    <div class="container" style="max-width: 720px;">
        <?php if (isset($_GET['form']) && $_GET['form'] === 'success'): ?>
            <div style="padding: 32px; background: #ecfdf5; border: 1px solid #10b981; border-radius: var(--radius); text-align:center; margin-bottom: 32px;">
                <h3 style="color: #065f46;"><?php _e('Дякуємо за заявку!', 'hygge-system'); ?></h3>
                <p style="color: #047857; margin-top: 8px;"><?php _e('Ми отримали вашу інформацію і зв\'яжемося протягом 24 годин.', 'hygge-system'); ?></p>
            </div>
        <?php elseif (isset($_GET['form']) && $_GET['form'] === 'incomplete'): ?>
            <div style="padding: 20px; background: #fef2f2; border: 1px solid #ef4444; border-radius: var(--radius); margin-bottom: 32px; color: #991b1b;">
                <?php _e('Будь ласка, заповніть обов\'язкові поля.', 'hygge-system'); ?>
            </div>
        <?php endif; ?>

        <form action="<?php echo esc_url(admin_url('admin-post.php')); ?>" method="post" style="display:grid; gap: 20px;">
            <input type="hidden" name="action" value="hygge_consultation">
            <?php wp_nonce_field('hygge_consultation', 'hygge_form_nonce'); ?>

            <div>
                <label style="display:block; margin-bottom: 8px; font-weight: 600;"><?php _e('Ваше ім\'я *', 'hygge-system'); ?></label>
                <input type="text" name="name" required style="width:100%; padding: 14px; border: 1px solid var(--color-border); border-radius: var(--radius); font-size: 1rem; font-family: inherit;">
            </div>

            <div>
                <label style="display:block; margin-bottom: 8px; font-weight: 600;"><?php _e('Телефон або Email *', 'hygge-system'); ?></label>
                <input type="text" name="contact" required style="width:100%; padding: 14px; border: 1px solid var(--color-border); border-radius: var(--radius); font-size: 1rem; font-family: inherit;">
            </div>

            <div>
                <label style="display:block; margin-bottom: 8px; font-weight: 600;"><?php _e('Розкажіть про ваш бізнес', 'hygge-system'); ?></label>
                <textarea name="message" rows="5" placeholder="<?php esc_attr_e('Поточна система обліку, кількість користувачів, основні задачі...', 'hygge-system'); ?>" style="width:100%; padding: 14px; border: 1px solid var(--color-border); border-radius: var(--radius); font-size: 1rem; font-family: inherit; resize: vertical;"></textarea>
            </div>

            <button type="submit" class="btn btn-primary btn-lg"><?php _e('Надіслати заявку', 'hygge-system'); ?></button>

            <p class="text-muted" style="font-size: 0.85rem; text-align: center;">
                <?php _e('Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних згідно з GDPR.', 'hygge-system'); ?>
            </p>
        </form>
    </div>
</section>

<?php get_footer(); ?>
