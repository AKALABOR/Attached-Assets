import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Settings, Workflow, Server, Users, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Наші послуги</h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              Повний цикл робіт з впровадження, налаштування та підтримки SAP Business One. Ми не просто інсталюємо софт, ми налаштовуємо його на вирішення ваших бізнес-завдань.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            
            {/* 1. Впровадження */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 order-2 md:order-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                    <Workflow className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">Впровадження ERP</h2>
                </div>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Перехід на нову систему — це складний проект. Ми використовуємо перевірену методологію впровадження SAP (Accelerated Implementation Program), яка мінімізує ризики та гарантує запуск у визначені терміни.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Детальний аудит та опис існуючих бізнес-процесів",
                    "Розробка концептуального дизайну системи",
                    "Підготовка плану міграції даних з 1С/BAS",
                    "Навчання ключових користувачів",
                    "Допомога при запуску системи в промислову експлуатацію"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 order-1 md:order-2 bg-slate-50 p-12 rounded-3xl border border-slate-100 flex items-center justify-center">
                <div className="text-slate-200">
                  <Workflow className="w-48 h-48" strokeWidth={1} />
                </div>
              </div>
            </div>

            {/* 2. Налаштування */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 bg-slate-50 p-12 rounded-3xl border border-slate-100 flex items-center justify-center">
                <div className="text-slate-200">
                  <Settings className="w-48 h-48" strokeWidth={1} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">Налаштування та доопрацювання</h2>
                </div>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  SAP Business One має потужний базовий функціонал, але кожен бізнес унікальний. Ми адаптуємо систему під специфічні потреби вашої компанії.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Створення специфічних звітів та дашбордів",
                    "Налаштування складних процесів затвердження документів",
                    "Розробка додаткових друкованих форм",
                    "Створення унікальних бізнес-правил (Alerts & Approvals)",
                    "Адаптація інтерфейсів користувача під різні ролі"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3. Інтеграції */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 order-2 md:order-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                    <Server className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">Інтеграції (API)</h2>
                </div>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Сучасний бізнес не живе у вакуумі. Ми об'єднуємо SAP Business One з іншими сервісами, які ви використовуєте, створюючи єдиний інформаційний ландшафт.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Інтеграція з e-commerce платформами (Magento, Shopify, WooCommerce)",
                    "Зв'язок з CRM системами (Salesforce, HubSpot)",
                    "Інтеграція з логістичними операторами (Нова Пошта, Укрпошта)",
                    "Обмін даними з системами електронного документообігу (Вчасно, Медок)",
                    "Інтеграція з банківськими системами (Клієнт-банк)"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 order-1 md:order-2 bg-slate-50 p-12 rounded-3xl border border-slate-100 flex items-center justify-center">
                <div className="text-slate-200">
                  <Server className="w-48 h-48" strokeWidth={1} />
                </div>
              </div>
            </div>

            {/* 4. Підтримка */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 bg-slate-50 p-12 rounded-3xl border border-slate-100 flex items-center justify-center">
                <div className="text-slate-200">
                  <Users className="w-48 h-48" strokeWidth={1} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">Супровід та підтримка</h2>
                </div>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Після запуску системи наша співпраця не закінчується. Ми забезпечуємо безперебійну роботу SAP Business One та допомагаємо розвивати її разом з вашим бізнесом.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Технічна підтримка користувачів (SLA)",
                    "Адміністрування баз даних",
                    "Встановлення оновлень та патчів",
                    "Моніторинг продуктивності системи",
                    "Консультації щодо використання нових функцій"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-50 border-t border-slate-200 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">Потрібна індивідуальна оцінка проекту?</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Розкажіть нам про свої задачі, і ми підготуємо попередній план та бюджет впровадження.
          </p>
          <Link href="/konsultatsiya">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white h-14 px-10 text-lg">
              Обговорити проект <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
