<?php
/**
 * Front page (Home) template
 * @package HyggeSystem
 */
get_header();
?>

<!-- HERO -->
<section class="hero">
    <div class="container hero-content fade-in">
        <span class="hero-badge"><?php _e('SAP SILVER PARTNER В УКРАЇНІ', 'hygge-system'); ?></span>
        <h1><?php _e('Масштабуйте бізнес без', 'hygge-system'); ?> <span class="text-accent"><?php _e('хаосу', 'hygge-system'); ?></span> <?php _e('в обліку', 'hygge-system'); ?></h1>
        <p class="lead">
            <?php _e('Ми допомагаємо українським компаніям перейти з 1С/BAS на міжнародну ERP-систему SAP Business One. Надійно, прозоро, з прицілом на європейські ринки.', 'hygge-system'); ?>
        </p>
        <div class="hero-cta">
            <a href="<?php echo esc_url(home_url('/konsultatsiya')); ?>" class="btn btn-primary btn-lg">
                <?php _e('Отримати консультацію', 'hygge-system'); ?>
            </a>
            <a href="<?php echo esc_url(home_url('/sap-business-one')); ?>" class="btn btn-outline btn-lg">
                <?php _e('Більше про SAP B1', 'hygge-system'); ?>
            </a>
        </div>
    </div>
</section>

<!-- STATS -->
<section class="stats-banner">
    <div class="container">
        <div class="stats-grid">
            <div class="fade-in"><div class="stat-number">10+</div><div class="stat-label"><?php _e('років досвіду', 'hygge-system'); ?></div></div>
            <div class="fade-in"><div class="stat-number">50+</div><div class="stat-label"><?php _e('успішних проектів', 'hygge-system'); ?></div></div>
            <div class="fade-in"><div class="stat-number">100+</div><div class="stat-label"><?php _e('задоволених клієнтів', 'hygge-system'); ?></div></div>
            <div class="fade-in"><div class="stat-number">SAP</div><div class="stat-label"><?php _e('сертифікація', 'hygge-system'); ?></div></div>
        </div>
    </div>
</section>

<!-- PROBLEMS -->
<section class="section section-muted">
    <div class="container">
        <div class="section-header fade-in">
            <h2><?php _e('Впізнаєте свою компанію?', 'hygge-system'); ?></h2>
            <p class="text-muted"><?php _e('Типові болі бізнесу, які вирішує ERP-система', 'hygge-system'); ?></p>
        </div>
        <div class="grid-4">
            <div class="card fade-in">
                <div class="card-icon">!</div>
                <h3><?php _e('Хаос в обліку', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('Дані розкидані по таблицях, файлах і системах. Зведення займає тижні.', 'hygge-system'); ?></p>
            </div>
            <div class="card fade-in">
                <div class="card-icon">×</div>
                <h3><?php _e('Помилки в даних', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('Ручне введення даних призводить до критичних помилок у звітах.', 'hygge-system'); ?></p>
            </div>
            <div class="card fade-in">
                <div class="card-icon">⌛</div>
                <h3><?php _e('Ручні процеси', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('Співробітники витрачають час на рутину замість стратегічних задач.', 'hygge-system'); ?></p>
            </div>
            <div class="card fade-in">
                <div class="card-icon">⚠</div>
                <h3><?php _e('Залежність від 1С', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('Ризики безпеки, обмежена підтримка, складнощі з виходом на ринки ЄС.', 'hygge-system'); ?></p>
            </div>
        </div>
    </div>
</section>

<!-- SAP SOLUTION -->
<section class="section">
    <div class="container">
        <div class="grid-2">
            <div class="fade-in">
                <span class="hero-badge" style="color: var(--color-accent); background: var(--color-accent-light); border-color: var(--color-accent);"><?php _e('РІШЕННЯ', 'hygge-system'); ?></span>
                <h2 style="margin-top: 16px;"><?php _e('SAP Business One — міжнародна ERP-система для вашого бізнесу', 'hygge-system'); ?></h2>
                <p class="lead"><?php _e('Готова альтернатива 1С/BAS, що працює в 170+ країнах і підходить як для українського, так і європейського ринку.', 'hygge-system'); ?></p>
                <ul style="list-style:none; padding:0;">
                    <li style="padding: 12px 0; border-bottom: 1px solid var(--color-border);"><strong class="text-accent">✓</strong> <?php _e('Міжнародний продукт із підтримкою в ЄС', 'hygge-system'); ?></li>
                    <li style="padding: 12px 0; border-bottom: 1px solid var(--color-border);"><strong class="text-accent">✓</strong> <?php _e('Масштабованість від 5 до 500+ користувачів', 'hygge-system'); ?></li>
                    <li style="padding: 12px 0; border-bottom: 1px solid var(--color-border);"><strong class="text-accent">✓</strong> <?php _e('Прозорість обліку та звітності в реальному часі', 'hygge-system'); ?></li>
                    <li style="padding: 12px 0;"><strong class="text-accent">✓</strong> <?php _e('Інтеграція з банками, маркетплейсами, CRM', 'hygge-system'); ?></li>
                </ul>
                <a href="<?php echo esc_url(home_url('/sap-business-one')); ?>" class="btn btn-primary" style="margin-top: 24px;"><?php _e('Дізнатися більше', 'hygge-system'); ?></a>
            </div>
            <div class="fade-in" style="background: var(--color-bg-dark); padding: 48px; border-radius: var(--radius); color: white;">
                <h3 style="color: var(--color-accent);"><?php _e('Чому SAP Business One?', 'hygge-system'); ?></h3>
                <p style="color: var(--color-text-muted); margin-top: 16px; line-height: 1.7;">
                    <?php _e('Це не просто ERP — це міжнародний стандарт, на якому працюють тисячі компаній по всьому світу. Від виробництва до дистрибуції, від роздрібної торгівлі до послуг.', 'hygge-system'); ?>
                </p>
                <div style="display:grid; grid-template-columns: repeat(2,1fr); gap: 24px; margin-top: 32px;">
                    <div><div style="font-size: 2rem; font-weight: 800; color: var(--color-accent);">170+</div><div style="color: var(--color-text-muted); font-size: 0.85rem;"><?php _e('країн', 'hygge-system'); ?></div></div>
                    <div><div style="font-size: 2rem; font-weight: 800; color: var(--color-accent);">75K+</div><div style="color: var(--color-text-muted); font-size: 0.85rem;"><?php _e('компаній', 'hygge-system'); ?></div></div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- SERVICES -->
<section class="section section-muted">
    <div class="container">
        <div class="section-header fade-in">
            <h2><?php _e('Наші послуги', 'hygge-system'); ?></h2>
            <p class="text-muted"><?php _e('Повний цикл — від першої консультації до постійної підтримки', 'hygge-system'); ?></p>
        </div>
        <div class="grid-4">
            <div class="card fade-in">
                <div class="card-icon">⚙</div>
                <h3><?php _e('Впровадження', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('Повний цикл впровадження SAP B1 з нуля.', 'hygge-system'); ?></p>
            </div>
            <div class="card fade-in">
                <div class="card-icon">⚡</div>
                <h3><?php _e('Налаштування', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('Кастомізація під ваші бізнес-процеси.', 'hygge-system'); ?></p>
            </div>
            <div class="card fade-in">
                <div class="card-icon">⇄</div>
                <h3><?php _e('Інтеграції', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('Зв\'язок з банками, CRM, e-commerce, складами.', 'hygge-system'); ?></p>
            </div>
            <div class="card fade-in">
                <div class="card-icon">★</div>
                <h3><?php _e('Підтримка', 'hygge-system'); ?></h3>
                <p class="text-muted"><?php _e('24/7 супровід, оновлення, навчання користувачів.', 'hygge-system'); ?></p>
            </div>
        </div>
    </div>
</section>

<!-- COMPARISON TABLE -->
<section class="section">
    <div class="container">
        <div class="section-header fade-in">
            <h2><?php _e('SAP Business One vs 1С/BAS', 'hygge-system'); ?></h2>
            <p class="text-muted"><?php _e('Чесне порівняння за ключовими критеріями', 'hygge-system'); ?></p>
        </div>
        <div style="overflow-x:auto;" class="fade-in">
            <table class="compare-table">
                <thead>
                    <tr>
                        <th><?php _e('Критерій', 'hygge-system'); ?></th>
                        <th class="sap-col">SAP Business One</th>
                        <th>1С / BAS</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td><?php _e('Міжнародна підтримка', 'hygge-system'); ?></td><td><span class="check">✓</span> <?php _e('170+ країн', 'hygge-system'); ?></td><td><span class="cross">✗</span> <?php _e('Локальна', 'hygge-system'); ?></td></tr>
                    <tr><td><?php _e('Робота на ринку ЄС', 'hygge-system'); ?></td><td><span class="check">✓</span> <?php _e('Так', 'hygge-system'); ?></td><td><span class="cross">✗</span> <?php _e('Ні', 'hygge-system'); ?></td></tr>
                    <tr><td><?php _e('Хмарне рішення', 'hygge-system'); ?></td><td><span class="check">✓</span> <?php _e('Cloud + On-Premise', 'hygge-system'); ?></td><td><?php _e('Частково', 'hygge-system'); ?></td></tr>
                    <tr><td><?php _e('Масштабованість', 'hygge-system'); ?></td><td><span class="check">✓</span> <?php _e('5–500+ користувачів', 'hygge-system'); ?></td><td><?php _e('Обмежена', 'hygge-system'); ?></td></tr>
                    <tr><td><?php _e('Безпека даних (Enterprise)', 'hygge-system'); ?></td><td><span class="check">✓</span> <?php _e('SAP HANA', 'hygge-system'); ?></td><td><?php _e('Базова', 'hygge-system'); ?></td></tr>
                    <tr><td><?php _e('GDPR-сумісність', 'hygge-system'); ?></td><td><span class="check">✓</span> <?php _e('Повна', 'hygge-system'); ?></td><td><span class="cross">✗</span> <?php _e('Ні', 'hygge-system'); ?></td></tr>
                    <tr><td><?php _e('Аналітика в реальному часі', 'hygge-system'); ?></td><td><span class="check">✓</span> <?php _e('Вбудовано', 'hygge-system'); ?></td><td><?php _e('Через надбудови', 'hygge-system'); ?></td></tr>
                </tbody>
            </table>
        </div>
    </div>
</section>

<!-- PROCESS -->
<section class="section section-dark">
    <div class="container">
        <div class="section-header fade-in">
            <h2 style="color:white;"><?php _e('Як ми працюємо', 'hygge-system'); ?></h2>
            <p style="color: var(--color-text-muted);"><?php _e('Прозорий процес впровадження від А до Я', 'hygge-system'); ?></p>
        </div>
        <div class="process-grid">
            <div class="process-step fade-in"><div class="process-num">1</div><h3 style="color:white;"><?php _e('Аудит', 'hygge-system'); ?></h3><p style="color: var(--color-text-muted);"><?php _e('Глибокий аналіз ваших бізнес-процесів.', 'hygge-system'); ?></p></div>
            <div class="process-step fade-in"><div class="process-num">2</div><h3 style="color:white;"><?php _e('Проектування', 'hygge-system'); ?></h3><p style="color: var(--color-text-muted);"><?php _e('Архітектура рішення під ваші потреби.', 'hygge-system'); ?></p></div>
            <div class="process-step fade-in"><div class="process-num">3</div><h3 style="color:white;"><?php _e('Впровадження', 'hygge-system'); ?></h3><p style="color: var(--color-text-muted);"><?php _e('Налаштування, інтеграції, навчання.', 'hygge-system'); ?></p></div>
            <div class="process-step fade-in"><div class="process-num">4</div><h3 style="color:white;"><?php _e('Підтримка', 'hygge-system'); ?></h3><p style="color: var(--color-text-muted);"><?php _e('Постійний супровід і розвиток системи.', 'hygge-system'); ?></p></div>
        </div>
    </div>
</section>

<!-- BLOG PREVIEWS -->
<section class="section">
    <div class="container">
        <div class="section-header fade-in">
            <h2><?php _e('Експертиза та аналітика', 'hygge-system'); ?></h2>
            <p class="text-muted"><?php _e('Статті про ERP-системи, цифрову трансформацію та автоматизацію', 'hygge-system'); ?></p>
        </div>
        <div class="blog-grid">
            <?php
            $recent = new WP_Query(['posts_per_page' => 3]);
            if ($recent->have_posts()) {
                while ($recent->have_posts()) {
                    $recent->the_post();
                    ?>
                    <article class="post-card fade-in">
                        <?php if (has_post_thumbnail()): ?>
                            <div class="post-card-image" style="background-image: url('<?php the_post_thumbnail_url('medium_large'); ?>'); background-size: cover; background-position: center;"></div>
                        <?php else: ?>
                            <div class="post-card-image" style="background: linear-gradient(135deg, var(--color-bg-dark), var(--color-accent));"></div>
                        <?php endif; ?>
                        <div class="post-card-content">
                            <div class="post-card-meta"><?php echo get_the_date(); ?></div>
                            <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                            <p class="text-muted"><?php echo wp_trim_words(get_the_excerpt(), 18); ?></p>
                        </div>
                    </article>
                    <?php
                }
                wp_reset_postdata();
            } else {
                // Placeholder cards
                $placeholders = [
                    ['Як перейти з 1С на SAP B1 без зупинки бізнесу', 'Покрокова стратегія міграції за 90 днів'],
                    ['ROI впровадження ERP: коли інвестиція окупається', 'Реальні кейси та цифри з українського ринку'],
                    ['SAP HANA: чому швидкість обліку має значення', 'In-memory обчислення і їх вплив на бізнес'],
                ];
                foreach ($placeholders as $p) {
                    echo '<article class="post-card fade-in">';
                    echo '<div class="post-card-image" style="background: linear-gradient(135deg, var(--color-bg-dark), var(--color-accent));"></div>';
                    echo '<div class="post-card-content">';
                    echo '<div class="post-card-meta">Стаття</div>';
                    echo '<h3><a href="#">' . esc_html($p[0]) . '</a></h3>';
                    echo '<p class="text-muted">' . esc_html($p[1]) . '</p>';
                    echo '</div></article>';
                }
            }
            ?>
        </div>
    </div>
</section>

<!-- CTA FORM -->
<section class="cta-form-section">
    <div class="container text-center">
        <h2><?php _e('Безкоштовний аудит бізнес-процесів', 'hygge-system'); ?></h2>
        <p class="lead"><?php _e('Залиште заявку — наш експерт зв\'яжеться з вами протягом 24 годин', 'hygge-system'); ?></p>

        <?php if (isset($_GET['form']) && $_GET['form'] === 'success'): ?>
            <div style="max-width:540px; margin:32px auto; padding: 20px; background: rgba(16,185,129,0.1); border: 1px solid #10b981; border-radius: var(--radius); color: #10b981;">
                <?php _e('Дякуємо! Ми зв\'яжемося з вами найближчим часом.', 'hygge-system'); ?>
            </div>
        <?php endif; ?>

        <form action="<?php echo esc_url(admin_url('admin-post.php')); ?>" method="post" class="cta-form">
            <input type="hidden" name="action" value="hygge_consultation">
            <?php wp_nonce_field('hygge_consultation', 'hygge_form_nonce'); ?>
            <input type="text" name="name" placeholder="Ваше ім'я" required>
            <input type="text" name="contact" placeholder="Телефон або email" required>
            <textarea name="message" placeholder="Коротко про ваш бізнес (необов'язково)" rows="3"></textarea>
            <button type="submit" class="btn btn-primary btn-lg"><?php _e('Замовити аудит', 'hygge-system'); ?></button>
        </form>
    </div>
</section>

<?php get_footer(); ?>
