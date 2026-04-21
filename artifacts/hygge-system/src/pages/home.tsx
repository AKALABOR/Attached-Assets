import { Link } from "wouter";
import {
  ArrowRight,
  Database,
  Wallet,
  Cog,
  BarChart3,
  Factory,
  ShoppingBag,
  Truck,
  Building2,
  Wrench,
  Plug,
  LifeBuoy,
  Settings,
  Search,
  Sliders,
  Upload,
  Rocket,
  HeadphonesIcon,
  Globe,
  CreditCard,
  FileText,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "radial-gradient(circle at 20% 30%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 80% 70%, #f59e0b 0%, transparent 50%)",
        }} />
        <div className="container mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wide mb-6">
              SAP SILVER PARTNER · УКРАЇНА
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
              Впровадження{" "}
              <span className="text-amber-500">SAP Business One</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
              Контроль бізнесу в одній системі. Сучасна європейська альтернатива 1С/BAS для українських компаній.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/konsultatsiya">
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 h-12 px-6">
                  Отримати консультацію <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/sap-business-one">
                <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800 h-12 px-6">
                  Дізнатись більше
                </Button>
              </Link>
            </div>
          </div>

          {/* Mockup */}
          <div className="relative hidden md:block">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl p-4 backdrop-blur">
              <div className="flex items-center gap-1.5 mb-3 pb-3 border-b border-slate-700">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                <div className="ml-auto text-xs text-slate-400">SAP Business One — Dashboard</div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-3">
                {[
                  { l: "Виручка", v: "₴ 8.4M", c: "text-amber-400" },
                  { l: "Замовлення", v: "342", c: "text-emerald-400" },
                  { l: "Маржа", v: "27%", c: "text-blue-400" },
                ].map((s) => (
                  <div key={s.l} className="bg-slate-900/60 rounded-lg p-3">
                    <div className="text-[10px] text-slate-400 uppercase">{s.l}</div>
                    <div className={`text-xl font-bold mt-1 ${s.c}`}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div className="bg-slate-900/60 rounded-lg p-3 h-32 flex items-end gap-1">
                {[40, 65, 50, 78, 60, 85, 72, 90, 68, 88, 95, 100].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-amber-600/40 to-amber-500 rounded-sm" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Рішення — 4 cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Рішення</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Що дає SAP Business One
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { i: Database, t: "Єдина система", d: "Усі процеси компанії в одному середовищі — від продажів до бухгалтерії." },
              { i: Wallet, t: "Контроль фінансів", d: "Реальний рух коштів, маржинальність, дебіторка — без затримок." },
              { i: Cog, t: "Автоматизація процесів", d: "Документообіг, узгодження, склад і виробництво — без ручної роботи." },
              { i: BarChart3, t: "Прозора аналітика", d: "Дашборди й звіти для власника й керівників у режимі реального часу." },
            ].map((c) => (
              <div key={c.t} className="border border-slate-200 rounded-xl p-6 hover:border-amber-500 hover:shadow-lg transition-all group bg-slate-50/50">
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 group-hover:bg-amber-500 flex items-center justify-center mb-4 transition-colors">
                  <c.i className="h-6 w-6 text-amber-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{c.t}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Що таке SAP Business One */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Про систему</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Що таке SAP Business One
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-4">
                SAP Business One — це повноцінна ERP-система для малого та середнього бізнесу від світового лідера SAP. Понад <strong>75 000 компаній</strong> у 170 країнах вже працюють з нею.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Система об'єднує фінанси, продажі, склад, закупівлі, виробництво і CRM в одному рішенні з гнучкою кастомізацією під ваш бізнес.
              </p>
              <a
                href="https://www.sap.com/ukraine/products/erp/business-one.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700"
              >
                Офіційний сайт SAP <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { i: Factory, t: "Виробництво" },
                { i: ShoppingBag, t: "Роздріб" },
                { i: Truck, t: "Дистрибуція" },
                { i: Building2, t: "Послуги" },
              ].map((c) => (
                <div key={c.t} className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                  <c.i className="h-10 w-10 text-amber-500 mx-auto mb-3" />
                  <div className="font-semibold text-slate-900">{c.t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Послуги */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Послуги</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Що ми робимо</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { i: Rocket, t: "Впровадження", d: "Запуск SAP B1 під ваш бізнес з нуля." },
              { i: Plug, t: "Інтеграції", d: "Зв'язок з банками, CRM, маркетплейсами." },
              { i: Wrench, t: "Доопрацювання", d: "Кастомні розробки під ваші процеси." },
              { i: LifeBuoy, t: "Підтримка", d: "Сервіс і консультації після запуску." },
            ].map((s) => (
              <div key={s.t} className="border-2 border-slate-100 rounded-xl p-6 hover:border-amber-500 transition-colors bg-white">
                <s.i className="h-10 w-10 text-amber-500 mb-4" />
                <h3 className="font-bold text-slate-900 text-lg mb-2">{s.t}</h3>
                <p className="text-slate-600 text-sm">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Як проходить впровадження */}
      <section className="py-20 md:py-28 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-amber-500 text-sm font-semibold uppercase tracking-wider mb-3">Процес</div>
            <h2 className="text-3xl md:text-4xl font-bold">Як проходить впровадження</h2>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { i: Search, t: "Аудит", d: "Аналіз процесів і вимог." },
              { i: Sliders, t: "Налаштування", d: "Конфігурація системи." },
              { i: Upload, t: "Міграція", d: "Перенесення даних." },
              { i: Rocket, t: "Запуск", d: "Тестування і старт." },
              { i: HeadphonesIcon, t: "Підтримка", d: "Розвиток і допомога." },
            ].map((s, i) => (
              <div key={s.t} className="relative">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-amber-500 transition-colors h-full">
                  <div className="text-amber-500 text-2xl font-bold mb-3">{String(i + 1).padStart(2, "0")}</div>
                  <s.i className="h-7 w-7 text-amber-500 mb-3" />
                  <h3 className="font-bold text-lg mb-1">{s.t}</h3>
                  <p className="text-slate-400 text-sm">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Інтеграції */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Інтеграції</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">З чим ми інтегруємо</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { i: Users, t: "CRM" },
              { i: Globe, t: "Сайти й маркетплейси" },
              { i: CreditCard, t: "Банки" },
              { i: FileText, t: "Документообіг" },
            ].map((c) => (
              <div key={c.t} className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center hover:bg-amber-50 hover:border-amber-200 transition-colors">
                <c.i className="h-12 w-12 text-slate-700 mx-auto mb-3" />
                <div className="font-semibold text-slate-900">{c.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Кейси прев'ю */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Кейси</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Наші впровадження</h2>
            </div>
            <Link href="/keysy">
              <Button variant="outline" className="border-slate-300">
                Усі кейси <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { c: "Виробнича компанія", t: "Запуск SAP B1 за 4 місяці", d: "Перехід з 1С на SAP Business One для 80 користувачів." },
              { c: "Дистрибуція FMCG", t: "Інтеграція з 5 банками", d: "Автоматизація фінансових операцій і платежів." },
              { c: "Роздрібна мережа", t: "20 точок в одній системі", d: "Централізований облік для мережі магазинів." },
            ].map((k) => (
              <Link key={k.t} href="/keysy" className="block bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-amber-300 transition-all group">
                <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 relative">
                  <div className="absolute inset-0 opacity-30" style={{
                    backgroundImage: "radial-gradient(circle at 30% 50%, #f59e0b 0%, transparent 60%)",
                  }} />
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-wider text-amber-600 font-semibold mb-2">{k.c}</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-amber-600 transition-colors">{k.t}</h3>
                  <p className="text-slate-600 text-sm">{k.d}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Перехід з 1С блок */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-amber-500 text-sm font-semibold uppercase tracking-wider mb-3">Перехід</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Переходите з <span className="text-amber-500">1С</span>?
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Ми робимо безболісний перехід на європейську ERP-систему. Перенесемо дані, налаштуємо процеси, навчимо команду — без зупинки бізнесу.
              </p>
              <Link href="/perehid-z-1c">
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 h-12 px-6">
                  Дізнатись про перехід <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "30+", l: "Успішних переходів" },
                { v: "3-6 міс", l: "Середній термін" },
                { v: "100%", l: "Збереження даних" },
                { v: "24/7", l: "Підтримка після" },
              ].map((s) => (
                <div key={s.l} className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
                  <div className="text-3xl font-bold text-amber-500 mb-1">{s.v}</div>
                  <div className="text-sm text-slate-300">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Форма зв'язку */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-slate-900 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Отримати консультацію</h2>
            <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
              Залиште заявку — наш експерт зв'яжеться з вами протягом 24 годин і допоможе підібрати рішення.
            </p>
            <Link href="/konsultatsiya">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 h-12 px-8">
                Залишити заявку <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
