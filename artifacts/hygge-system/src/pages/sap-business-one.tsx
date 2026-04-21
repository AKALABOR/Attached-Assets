import { Link } from "wouter";
import {
  ArrowRight,
  Cloud,
  Server,
  Factory,
  ShoppingBag,
  Truck,
  Building2,
  Wrench,
  Briefcase,
  Wallet,
  Users,
  Package,
  ShoppingCart,
  Cog,
  BarChart3,
  FileText,
  Globe,
  Shield,
  Zap,
  TrendingUp,
  Award,
  HeartHandshake,
  Gauge,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";

export default function SapBusinessOne() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-20 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-amber-400 text-xs font-semibold mb-6">
              SAP BUSINESS ONE
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              ERP-система світового рівня для вашого бізнесу
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Повноцінне рішення від SAP, що об'єднує фінанси, продажі, склад, виробництво та CRM в одній системі.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/konsultatsiya">
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 h-12 px-6">
                  Запросити демо <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="bg-slate-900 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-1.5 mb-4 pb-3 border-b border-slate-700">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              <div className="ml-auto text-xs text-slate-400">SAP Business One</div>
            </div>
            <div className="space-y-3">
              {["Фінанси", "Продажі", "Склад", "Виробництво", "CRM"].map((m, i) => (
                <div key={m} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/60">
                  <div className="w-8 h-8 rounded bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-sm">
                    {i + 1}
                  </div>
                  <div className="text-white font-medium">{m}</div>
                  <div className="ml-auto text-emerald-400 text-xs">● активно</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Что это за система */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Про систему</div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Що таке SAP Business One
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            SAP Business One — це інтегрована ERP-платформа, спеціально розроблена для малого та середнього бізнесу. Понад <strong>75 000 компаній</strong> у 170 країнах вже використовують її для управління фінансами, операціями і клієнтами.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Система доступна як в хмарі, так і на власних серверах, підтримує українську локалізацію і вимоги законодавства.
          </p>
        </div>
      </section>

      {/* Для кого подходит */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Цільова аудиторія</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Для кого підходить</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { i: Factory, t: "Виробництво", d: "Управління собівартістю і MRP." },
              { i: Truck, t: "Дистрибуція", d: "Контроль складів і логістики." },
              { i: ShoppingBag, t: "Роздріб", d: "POS, склад, лояльність." },
              { i: Briefcase, t: "B2B-послуги", d: "Проекти й тайм-менеджмент." },
              { i: Building2, t: "Будівництво", d: "Кошториси й контракти." },
              { i: Wrench, t: "Сервіс", d: "Гарантія, ремонти, виїзди." },
            ].map((c) => (
              <div key={c.t} className="bg-slate-50 border border-slate-200 rounded-xl p-6 hover:border-amber-500 transition-colors">
                <c.i className="h-9 w-9 text-amber-500 mb-3" />
                <h3 className="font-bold text-slate-900 mb-1">{c.t}</h3>
                <p className="text-slate-600 text-sm">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Основные возможности */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Можливості</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Основні модулі</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: Wallet, t: "Фінанси й бухгалтерія" },
              { i: Users, t: "CRM і продажі" },
              { i: Package, t: "Склад і запаси" },
              { i: ShoppingCart, t: "Закупівлі" },
              { i: Cog, t: "Виробництво" },
              { i: BarChart3, t: "Аналітика й звіти" },
              { i: FileText, t: "Документообіг" },
              { i: Globe, t: "Локалізація 🇺🇦" },
            ].map((c) => (
              <div key={c.t} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-amber-300 transition-all">
                <c.i className="h-8 w-8 text-amber-500 mb-3" />
                <h3 className="font-semibold text-slate-900 text-sm">{c.t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Варианты использования */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Варіанти</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Як можна розгорнути</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="border-2 border-slate-200 rounded-2xl p-8 hover:border-amber-500 transition-colors">
              <Cloud className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Хмара</h3>
              <p className="text-slate-600 leading-relaxed">
                SAP Business One Cloud — підписка з оплатою щомісячно. Без серверів, з оновленнями і резервним копіюванням від провайдера.
              </p>
            </div>
            <div className="border-2 border-slate-200 rounded-2xl p-8 hover:border-amber-500 transition-colors">
              <Server className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Встановлений софт</h3>
              <p className="text-slate-600 leading-relaxed">
                On-premise — встановлення на ваших серверах. Повний контроль даних і максимальна гнучкість кастомізації.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="py-20 md:py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-amber-500 text-sm font-semibold uppercase tracking-wider mb-3">Переваги</div>
            <h2 className="text-3xl md:text-4xl font-bold">Чому SAP Business One</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: Award, t: "Бренд №1", d: "Світовий лідер ERP." },
              { i: Shield, t: "Безпека", d: "Корпоративний рівень." },
              { i: Zap, t: "Швидкий запуск", d: "3-6 місяців." },
              { i: TrendingUp, t: "Масштабування", d: "Зростає з бізнесом." },
              { i: Globe, t: "Українська 🇺🇦", d: "Локалізація і ПДВ." },
              { i: HeartHandshake, t: "Партнер SAP", d: "Прямий супровід." },
              { i: Gauge, t: "Швидкодія", d: "HANA — секунди." },
              { i: Cog, t: "Гнучкість", d: "Налаштування під вас." },
            ].map((c) => (
              <div key={c.t} className="bg-slate-800/60 border border-slate-700 rounded-xl p-5 hover:border-amber-500 transition-colors">
                <c.i className="h-8 w-8 text-amber-500 mb-3" />
                <h3 className="font-bold mb-1">{c.t}</h3>
                <p className="text-slate-400 text-sm">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-amber-500 text-slate-900">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Готові побачити SAP B1 в дії?</h2>
          <p className="text-lg mb-8 text-slate-800">
            Запросіть безкоштовне демо — покажемо, як система працюватиме саме під ваш бізнес.
          </p>
          <Link href="/konsultatsiya">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white border-0 h-12 px-8">
              Запросити демо <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
