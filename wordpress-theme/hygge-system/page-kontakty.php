<?php
/**
 * Template Name: Контакти
 * @package HyggeSystem
 */
get_header();
?>

<section class="page-hero">
    <div class="container">
        <h1><?php _e('Про нас та контакти', 'hygge-system'); ?></h1>
        <p><?php _e('Команда експертів з 10+ років досвіду впровадження SAP Business One в Україні.', 'hygge-system'); ?></p>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="grid-2">
            <div>
                <h2><?php _e('Філософія Hygge', 'hygge-system'); ?></h2>
                <p class="lead"><?php _e('Hygge — це данське слово, що означає затишок, спокій і впевненість. Саме так має почуватися власник бізнесу, коли його ERP-система працює бездоганно.', 'hygge-system'); ?></p>
                <p><?php _e('Ми обрали цю назву невипадково. Наша місія — позбавити українські компанії хаосу в обліку та дати їм впевненість у даних, з якими вони працюють кожен день.', 'hygge-system'); ?></p>
                <p style="margin-top:16px;"><?php _e('Ми — офіційний партнер SAP в Україні з 10+ роками досвіду впровадження ERP-систем для бізнесу різного масштабу — від 5 до 500+ користувачів.', 'hygge-system'); ?></p>
            </div>
            <div style="background: var(--color-bg-muted); padding: 48px; border-radius: var(--radius);">
                <h3><?php _e('Наші контакти', 'hygge-system'); ?></h3>
                <div style="margin-top: 24px;">
                    <div style="padding: 16px 0; border-bottom: 1px solid var(--color-border);">
                        <div class="text-muted" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;"><?php _e('Адреса', 'hygge-system'); ?></div>
                        <div style="margin-top: 4px; font-weight: 600;">м. Київ, вул. Хрещатик, 1</div>
                    </div>
                    <div style="padding: 16px 0; border-bottom: 1px solid var(--color-border);">
                        <div class="text-muted" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;"><?php _e('Телефон', 'hygge-system'); ?></div>
                        <div style="margin-top: 4px;"><a href="tel:+380000000000" style="font-weight: 600; color: var(--color-text);">+380 (00) 000 00 00</a></div>
                    </div>
                    <div style="padding: 16px 0; border-bottom: 1px solid var(--color-border);">
                        <div class="text-muted" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;">Email</div>
                        <div style="margin-top: 4px;"><a href="mailto:info@hyggesystem.com" style="font-weight: 600; color: var(--color-text);">info@hyggesystem.com</a></div>
                    </div>
                    <div style="padding: 16px 0;">
                        <div class="text-muted" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;"><?php _e('Графік', 'hygge-system'); ?></div>
                        <div style="margin-top: 4px; font-weight: 600;">Пн-Пт: 9:00 — 19:00</div>
                    </div>
                </div>
                <a href="<?php echo esc_url(home_url('/konsultatsiya')); ?>" class="btn btn-primary" style="margin-top: 24px; width: 100%;"><?php _e('Замовити дзвінок', 'hygge-system'); ?></a>
            </div>
        </div>
    </div>
</section>

<section class="section section-muted">
    <div class="container">
        <div class="section-header"><h2><?php _e('Чому обирають нас', 'hygge-system'); ?></h2></div>
        <div class="grid-3">
            <div class="card text-center"><div style="font-size: 2.5rem; font-weight: 800; color: var(--color-accent);">10+</div><h3 style="margin-top: 16px;"><?php _e('років на ринку', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Досвід впровадження ERP в Україні з 2014 року.', 'hygge-system'); ?></p></div>
            <div class="card text-center"><div style="font-size: 2.5rem; font-weight: 800; color: var(--color-accent);">50+</div><h3 style="margin-top: 16px;"><?php _e('успішних проектів', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Від виробництва до дистрибуції — досвід у 12+ галузях.', 'hygge-system'); ?></p></div>
            <div class="card text-center"><div style="font-size: 2.5rem; font-weight: 800; color: var(--color-accent);">SAP</div><h3 style="margin-top: 16px;"><?php _e('Silver Partner', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Офіційна сертифікація і пряма підтримка від SAP.', 'hygge-system'); ?></p></div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
