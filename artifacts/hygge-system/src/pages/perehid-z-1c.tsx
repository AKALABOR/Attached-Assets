import { Link } from "wouter";
import {
  ArrowRight,
  AlertTriangle,
  Globe,
  Lock,
  TrendingDown,
  Eye,
  Shield,
  Sparkles,
  Database,
  FolderOpen,
  Boxes,
  FileText,
  Search,
  ClipboardCheck,
  Upload,
  Rocket,
  HeadphonesIcon,
  Calendar,
  Users,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";

export default function PerehidZ1c() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-950 via-slate-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 70% 30%, #f59e0b 0%, transparent 50%)",
        }} />
        <div className="container mx-auto px-4 py-20 md:py-28 relative max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold mb-6">
            ⚠ САНКЦІЇ ПРОТИ 1С · ПЕРЕХІД ОБОВ'ЯЗКОВИЙ
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] mb-6">
            Перехід з <span className="text-amber-500">1С</span> на SAP Business One
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
            Повний перенос даних, налаштування процесів і навчання команди — без зупинки бізнесу. Європейська ERP замість небезпечного російського ПЗ.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/konsultatsiya">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 h-12 px-6">
                Запросити демо <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Чому йдуть з 1С */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <div className="text-red-600 text-sm font-semibold uppercase tracking-wider mb-3">Причини</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Чому компанії йдуть з 1С</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { i: AlertTriangle, t: "Санкції", d: "1С потрапила під санкції РНБО з 2022 року." },
              { i: Lock, t: "Безпека даних", d: "Ризики витоку інформації через російське ПЗ." },
              { i: Globe, t: "Обмеження", d: "Немає офіційної підтримки в Україні." },
              { i: TrendingDown, t: "Застарілість", d: "Технології відстають від європейських ERP." },
            ].map((c) => (
              <div key={c.t} className="border border-slate-200 rounded-xl p-6 bg-slate-50/50 hover:border-red-300 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center mb-4">
                  <c.i className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{c.t}</h3>
                <p className="text-slate-600 text-sm">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Що отримаєте */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Результат</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Що ви отримаєте після переходу</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-6xl mx-auto">
            {[
              { i: Eye, t: "Прозорість", d: "Реальна картина бізнесу в реальному часі." },
              { i: Shield, t: "Безпека", d: "Європейський рівень захисту даних." },
              { i: TrendingDown, t: "Контроль витрат", d: "Точна собівартість і маржинальність." },
              { i: Sparkles, t: "Сучасні технології", d: "HANA, AI, мобільний доступ." },
              { i: Globe, t: "Інтеграція з ЄС", d: "Сумісність зі стандартами IFRS." },
            ].map((c) => (
              <div key={c.t} className="bg-white border border-slate-200 rounded-xl p-6 hover:border-amber-500 transition-colors">
                <c.i className="h-9 w-9 text-amber-500 mb-3" />
                <h3 className="font-bold text-slate-900 mb-1">{c.t}</h3>
                <p className="text-slate-600 text-sm">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Що переноситься */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Міграція</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Що переноситься з 1С
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Ми переносимо всі ваші історичні дані без втрат — в новій системі ви продовжуєте працювати з тим самим контекстом, тільки на сучасній платформі.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { i: Database, t: "Дані" },
                { i: FolderOpen, t: "Довідники" },
                { i: Boxes, t: "Залишки" },
                { i: FileText, t: "Документи" },
              ].map((c) => (
                <div key={c.t} className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
                  <c.i className="h-10 w-10 text-amber-600 mx-auto mb-2" />
                  <div className="font-semibold text-slate-900">{c.t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Як проходить перехід */}
      <section className="py-20 md:py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-amber-500 text-sm font-semibold uppercase tracking-wider mb-3">Процес</div>
            <h2 className="text-3xl md:text-4xl font-bold">Як проходить перехід</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-4">
            {[
              { i: Search, t: "Аудит", d: "Аналізуємо вашу поточну 1С-систему, процеси й вимоги." },
              { i: ClipboardCheck, t: "План міграції", d: "Готуємо детальний план з термінами і відповідальними." },
              { i: Upload, t: "Перенос даних", d: "Переносимо довідники, залишки, документи і налаштування." },
              { i: Rocket, t: "Запуск", d: "Тестування, паралельна робота двох систем, фінальний перехід." },
              { i: HeadphonesIcon, t: "Підтримка", d: "Навчання команди, супровід і розвиток системи." },
            ].map((s, i) => (
              <div key={s.t} className="flex gap-5 bg-slate-800/60 border border-slate-700 rounded-xl p-6 hover:border-amber-500 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-500 text-slate-900 flex items-center justify-center font-bold text-lg">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <s.i className="h-5 w-5 text-amber-500" />
                    <h3 className="text-xl font-bold">{s.t}</h3>
                  </div>
                  <p className="text-slate-300">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Терміни */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Терміни</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Скільки триває перехід</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { i: Calendar, s: "Малий бізнес", t: "2-3 місяці", d: "До 20 користувачів, прості процеси." },
              { i: Users, s: "Середній бізнес", t: "3-5 місяців", d: "20-100 користувачів, кілька юросіб." },
              { i: TrendingDown, s: "Великий бізнес", t: "5-9 місяців", d: "100+ користувачів, складна структура." },
            ].map((c) => (
              <div key={c.s} className="bg-slate-50 border-2 border-slate-200 rounded-xl p-6 text-center hover:border-amber-500 transition-colors">
                <c.i className="h-10 w-10 text-amber-500 mx-auto mb-3" />
                <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">{c.s}</div>
                <div className="text-2xl font-bold text-slate-900 mb-2">{c.t}</div>
                <p className="text-slate-600 text-sm">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ризики */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">Гарантії</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Ризики і як ми їх закриваємо</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-3">
            {[
              { r: "Зупинка роботи бізнесу під час переходу", s: "Паралельна робота двох систем — без жодного дня простою." },
              { r: "Втрата історичних даних", s: "Повний перенос з валідацією і резервними копіями на кожному етапі." },
              { r: "Команда не сприйме нову систему", s: "Програма навчання, документація українською, корпоративний тренер." },
              { r: "Перевищення бюджету і термінів", s: "Фіксована вартість і зрозумілий план з контрольними точками." },
              { r: "Складність налаштування під специфіку", s: "Досвід у 12+ галузях і власна команда розробників." },
            ].map((row, i) => (
              <div key={i} className="grid md:grid-cols-2 gap-0 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="flex items-start gap-3 p-5 border-b md:border-b-0 md:border-r border-slate-200 bg-red-50/50">
                  <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-red-600 font-semibold mb-1">Ризик</div>
                    <div className="text-slate-900 font-medium">{row.r}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-5 bg-emerald-50/50">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-emerald-700 font-semibold mb-1">Наше рішення</div>
                    <div className="text-slate-900 font-medium">{row.s}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-amber-500 text-slate-900">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Запросіть демо переходу</h2>
          <p className="text-lg mb-8 text-slate-800">
            Покажемо, як виглядає міграція саме у вашому випадку — з оцінкою термінів і вартості.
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
