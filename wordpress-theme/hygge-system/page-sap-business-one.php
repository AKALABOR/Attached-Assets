<?php
/**
 * Template Name: SAP Business One
 * @package HyggeSystem
 */
get_header();
?>

<section class="page-hero">
    <div class="container">
        <h1>SAP Business One</h1>
        <p><?php _e('Міжнародна ERP-система, що підходить для українського та європейського ринку. Від виробництва до дистрибуції — готове рішення для зростання.', 'hygge-system'); ?></p>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="grid-2">
            <div>
                <h2><?php _e('Що таке SAP Business One?', 'hygge-system'); ?></h2>
                <p><?php _e('SAP Business One — це інтегрована ERP-система від світового лідера SAP, спеціально розроблена для малого та середнього бізнесу. Вона об\'єднує всі ключові процеси компанії: фінанси, продажі, закупівлі, склад, виробництво та CRM — в одному рішенні.', 'hygge-system'); ?></p>
                <p style="margin-top: 16px;"><?php _e('Понад 75 000 компаній у 170+ країнах світу довіряють SAP B1 щодня.', 'hygge-system'); ?></p>
            </div>
            <div style="background: var(--color-bg-muted); padding: 32px; border-radius: var(--radius);">
                <h3><?php _e('Кому підходить', 'hygge-system'); ?></h3>
                <ul style="list-style:none; margin-top: 16px;">
                    <li style="padding: 8px 0;">→ <?php _e('Дистрибуційні компанії', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;">→ <?php _e('Виробничі підприємства', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;">→ <?php _e('Роздрібна торгівля', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;">→ <?php _e('Логістика та транспорт', 'hygge-system'); ?></li>
                    <li style="padding: 8px 0;">→ <?php _e('Сервісні компанії', 'hygge-system'); ?></li>
                </ul>
            </div>
        </div>
    </div>
</section>

<section class="section section-muted">
    <div class="container">
        <div class="section-header"><h2><?php _e('Функціонал', 'hygge-system'); ?></h2></div>
        <div class="grid-3">
            <div class="card"><h3><?php _e('Фінанси та облік', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Бухгалтерія, банк, каса, звітність українською та англійською.', 'hygge-system'); ?></p></div>
            <div class="card"><h3><?php _e('Продажі та CRM', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Воронка, угоди, контракти, аналітика.', 'hygge-system'); ?></p></div>
            <div class="card"><h3><?php _e('Закупівлі', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Постачальники, замовлення, контроль цін.', 'hygge-system'); ?></p></div>
            <div class="card"><h3><?php _e('Складський облік', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Багатоскладський облік, серії, партії, штрих-коди.', 'hygge-system'); ?></p></div>
            <div class="card"><h3><?php _e('Виробництво', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('BOM, виробничі замовлення, планування.', 'hygge-system'); ?></p></div>
            <div class="card"><h3><?php _e('Аналітика', 'hygge-system'); ?></h3><p class="text-muted"><?php _e('Дашборди в реальному часі, кастомні звіти.', 'hygge-system'); ?></p></div>
        </div>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="section-header"><h2><?php _e('Часті запитання', 'hygge-system'); ?></h2></div>
        <div style="max-width: 800px; margin: 0 auto;">
            <?php
            $faqs = [
                ['Скільки часу займає впровадження?', 'Стандартний термін — від 2 до 6 місяців залежно від складності бізнес-процесів.'],
                ['Чи можна мігрувати дані з 1С?', 'Так, ми маємо готові інструменти міграції довідників, залишків та історії операцій.'],
                ['SAP B1 працює на українській мові?', 'Так, повна локалізація українською, російською, англійською.'],
                ['Скільки коштує ліцензія?', 'Вартість залежить від кількості користувачів і модулів. Розрахуємо персонально після аудиту.'],
                ['Чи є хмарна версія?', 'Так, SAP B1 доступна як в хмарі (SAP HANA Cloud), так і on-premise.'],
            ];
            foreach ($faqs as $faq) {
                echo '<div class="faq-item">';
                echo '<div class="faq-question">' . esc_html($faq[0]) . '</div>';
                echo '<div class="faq-answer">' . esc_html($faq[1]) . '</div>';
                echo '</div>';
            }
            ?>
        </div>
        <div style="text-align:center; margin-top: 56px;">
            <a href="<?php echo esc_url(home_url('/konsultatsiya')); ?>" class="btn btn-primary btn-lg"><?php _e('Отримати консультацію', 'hygge-system'); ?></a>
        </div>
    </div>
</section>

<?php get_footer(); ?>
