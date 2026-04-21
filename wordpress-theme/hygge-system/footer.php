<?php
/**
 * Footer template
 * @package HyggeSystem
 */
?>
</main>

<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-col">
                <a href="<?php echo esc_url(home_url('/')); ?>" class="site-logo" style="margin-bottom: 16px;">
                    <span class="site-logo-mark">H</span><span><?php bloginfo('name'); ?></span>
                </a>
                <p style="color: var(--color-text-muted); margin-top: 16px;">
                    <?php _e('Інтегратор SAP Business One в Україні. Допомагаємо бізнесу масштабуватися без хаосу в обліку.', 'hygge-system'); ?>
                </p>
            </div>

            <div class="footer-col">
                <h4><?php _e('Навігація', 'hygge-system'); ?></h4>
                <ul>
                    <li><a href="<?php echo esc_url(home_url('/')); ?>">Головна</a></li>
                    <li><a href="<?php echo esc_url(home_url('/sap-business-one')); ?>">SAP Business One</a></li>
                    <li><a href="<?php echo esc_url(home_url('/poslugy')); ?>">Послуги</a></li>
                    <li><a href="<?php echo esc_url(home_url('/blog')); ?>">Блог</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4><?php _e('Послуги', 'hygge-system'); ?></h4>
                <ul>
                    <li><a href="<?php echo esc_url(home_url('/poslugy')); ?>">Впровадження</a></li>
                    <li><a href="<?php echo esc_url(home_url('/poslugy')); ?>">Налаштування</a></li>
                    <li><a href="<?php echo esc_url(home_url('/poslugy')); ?>">Інтеграції</a></li>
                    <li><a href="<?php echo esc_url(home_url('/poslugy')); ?>">Підтримка</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4><?php _e('Контакти', 'hygge-system'); ?></h4>
                <ul>
                    <li>Київ, Україна</li>
                    <li><a href="mailto:info@hyggesystem.com">info@hyggesystem.com</a></li>
                    <li><a href="tel:+380000000000">+380 (00) 000 00 00</a></li>
                </ul>
            </div>
        </div>

        <div class="footer-bottom">
            &copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. <?php _e('Всі права захищені.', 'hygge-system'); ?>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
