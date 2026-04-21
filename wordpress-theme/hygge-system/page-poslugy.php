<?php
/**
 * Template Name: Послуги
 * @package HyggeSystem
 */
get_header();
?>

<section class="page-hero">
    <div class="container">
        <h1><?php _e('Послуги', 'hygge-system'); ?></h1>
        <p><?php _e('Повний цикл роботи з SAP Business One — від першої консультації до постійного супроводу та розвитку системи.', 'hygge-system'); ?></p>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="grid-2" style="margin-bottom: 64px;">
            <div>
                <span class="hero-badge" style="color: var(--color-accent); background: var(--color-accent-light); border-color: var(--color-accent);">01 — <?php _e('ВПРОВАДЖЕННЯ', 'hygge-system'); ?></span>
                <h2 style="margin-top: 16px;"><?php _e('Впровадження SAP Business One', 'hygge-system'); ?></h2>
                <p class="lead"><?php _e('Повний цикл проекту впровадження — від аналізу бізнес-процесів до запуску системи в продуктив.', 'hygge-system'); ?></p>
                <ul style="list-style:none; padding:0;">
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Аналіз поточних процесів', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Архітектура системи', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Міграція даних з 1С/BAS', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Навчання користувачів', 'hygge-system'); ?></li>
                </ul>
            </div>
            <div style="background: var(--color-bg-dark); padding: 48px; border-radius: var(--radius); color: white;">
                <div style="font-size: 4rem; font-weight: 800; color: var(--color-accent); line-height: 1;">2-6</div>
                <div style="color: var(--color-text-muted); margin-top: 8px;"><?php _e('місяців на впровадження', 'hygge-system'); ?></div>
                <p style="color: var(--color-text-muted); margin-top: 24px; line-height: 1.7;"><?php _e('Чітка методологія, етапність, прозорі KPI. Ви завжди знаєте, на якому етапі проект.', 'hygge-system'); ?></p>
            </div>
        </div>

        <div class="grid-2" style="margin-bottom: 64px;">
            <div style="background: var(--color-bg-muted); padding: 48px; border-radius: var(--radius);">
                <div style="font-size: 4rem; font-weight: 800; color: var(--color-accent); line-height: 1;">100%</div>
                <div class="text-muted" style="margin-top: 8px;"><?php _e('кастомізації під ваші процеси', 'hygge-system'); ?></div>
                <p class="text-muted" style="margin-top: 24px; line-height: 1.7;"><?php _e('Ми не нав\'язуємо «коробку» — система адаптується під ваш бізнес.', 'hygge-system'); ?></p>
            </div>
            <div>
                <span class="hero-badge" style="color: var(--color-accent); background: var(--color-accent-light); border-color: var(--color-accent);">02 — <?php _e('НАЛАШТУВАННЯ', 'hygge-system'); ?></span>
                <h2 style="margin-top: 16px;"><?php _e('Налаштування та кастомізація', 'hygge-system'); ?></h2>
                <p class="lead"><?php _e('Адаптація системи під унікальні бізнес-процеси вашої компанії.', 'hygge-system'); ?></p>
                <ul style="list-style:none; padding:0;">
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Кастомні форми і поля', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Автоматизація бізнес-логіки', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Друковані форми та звіти', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Налаштування ролей і прав', 'hygge-system'); ?></li>
                </ul>
            </div>
        </div>

        <div class="grid-2" style="margin-bottom: 64px;">
            <div>
                <span class="hero-badge" style="color: var(--color-accent); background: var(--color-accent-light); border-color: var(--color-accent);">03 — <?php _e('ІНТЕГРАЦІЇ', 'hygge-system'); ?></span>
                <h2 style="margin-top: 16px;"><?php _e('Інтеграції з зовнішніми системами', 'hygge-system'); ?></h2>
                <p class="lead"><?php _e('Зв\'яжемо SAP B1 з банками, маркетплейсами, CRM, складами та іншими сервісами.', 'hygge-system'); ?></p>
                <ul style="list-style:none; padding:0;">
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Клієнт-банк (всі українські банки)', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('E-commerce (Prom, Rozetka, власні сайти)', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('CRM (HubSpot, Pipedrive, Bitrix)', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Логістика (Нова Пошта, Укрпошта)', 'hygge-system'); ?></li>
                </ul>
            </div>
            <div style="background: var(--color-bg-dark); padding: 48px; border-radius: var(--radius); color: white;">
                <div style="font-size: 4rem; font-weight: 800; color: var(--color-accent); line-height: 1;">50+</div>
                <div style="color: var(--color-text-muted); margin-top: 8px;"><?php _e('готових інтеграцій', 'hygge-system'); ?></div>
                <p style="color: var(--color-text-muted); margin-top: 24px; line-height: 1.7;"><?php _e('REST API, SOAP, прямі підключення до баз даних — використовуємо найкращий спосіб для кожного випадку.', 'hygge-system'); ?></p>
            </div>
        </div>

        <div class="grid-2">
            <div style="background: var(--color-bg-muted); padding: 48px; border-radius: var(--radius);">
                <div style="font-size: 4rem; font-weight: 800; color: var(--color-accent); line-height: 1;">24/7</div>
                <div class="text-muted" style="margin-top: 8px;"><?php _e('супровід для ключових клієнтів', 'hygge-system'); ?></div>
                <p class="text-muted" style="margin-top: 24px; line-height: 1.7;"><?php _e('SLA з гарантованим часом реакції. Ваш бізнес не зупиняється.', 'hygge-system'); ?></p>
            </div>
            <div>
                <span class="hero-badge" style="color: var(--color-accent); background: var(--color-accent-light); border-color: var(--color-accent);">04 — <?php _e('ПІДТРИМКА', 'hygge-system'); ?></span>
                <h2 style="margin-top: 16px;"><?php _e('Технічна підтримка та супровід', 'hygge-system'); ?></h2>
                <p class="lead"><?php _e('Постійний супровід системи, оновлення, консультації, навчання нових співробітників.', 'hygge-system'); ?></p>
                <ul style="list-style:none; padding:0;">
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Helpdesk у робочий і неробочий час', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Регулярні оновлення системи', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Розвиток функціоналу', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;"><span class="text-accent">✓</span> <?php _e('Аудит продуктивності', 'hygge-system'); ?></li>
                </ul>
            </div>
        </div>
    </div>
</section>

<section class="cta-form-section">
    <div class="container text-center">
        <h2><?php _e('Готові обговорити ваш проект?', 'hygge-system'); ?></h2>
        <p class="lead"><?php _e('Замовте безкоштовну консультацію — підберемо оптимальне рішення', 'hygge-system'); ?></p>
        <a href="<?php echo esc_url(home_url('/konsultatsiya')); ?>" class="btn btn-primary btn-lg" style="margin-top: 16px;"><?php _e('Замовити консультацію', 'hygge-system'); ?></a>
    </div>
</section>

<?php get_footer(); ?>
