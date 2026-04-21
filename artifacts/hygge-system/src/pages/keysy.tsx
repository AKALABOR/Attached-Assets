import { Link } from "wouter";
import { ArrowRight, Factory, Truck, ShoppingBag, Building2, Wrench, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";

const cases = [
  {
    icon: Factory,
    industry: "Виробництво",
    title: "Запуск SAP B1 за 4 місяці на виробничому підприємстві",
    desc: "Перехід з 1С на SAP Business One для 80 користувачів. Налаштовано MRP, контроль собівартості і виробничий облік.",
    metrics: [
      { v: "80", l: "користувачів" },
      { v: "4 міс", l: "термін запуску" },
      { v: "−35%", l: "час обробки замовлень" },
    ],
  },
  {
    icon: Truck,
    industry: "Дистрибуція FMCG",
    title: "Інтеграція SAP B1 з 5 банками і CRM",
    desc: "Автоматизовано фінансові операції, банківські виписки і платежі. Інтеграція з amoCRM для відділу продажів.",
    metrics: [
      { v: "5", l: "банків" },
      { v: "120", l: "користувачів" },
      { v: "−60%", l: "ручної роботи" },
    ],
  },
  {
    icon: ShoppingBag,
    industry: "Роздрібна мережа",
    title: "20 точок продажу в одній системі",
    desc: "Централізований облік для мережі магазинів. Управління асортиментом, ціноутворенням і складами з єдиного офісу.",
    metrics: [
      { v: "20", l: "магазинів" },
      { v: "12k", l: "SKU" },
      { v: "+18%", l: "оборотність" },
    ],
  },
  {
    icon: Building2,
    industry: "Будівництво",
    title: "Управління проектами і кошторисами",
    desc: "Облік контрактів, кошторисів і виконаних робіт. Контроль фінансів по кожному об'єкту в реальному часі.",
    metrics: [
      { v: "15", l: "об'єктів" },
      { v: "45", l: "користувачів" },
      { v: "5 міс", l: "термін" },
    ],
  },
  {
    icon: Wrench,
    industry: "Сервіс і ремонт",
    title: "Автоматизація сервісного відділу",
    desc: "Управління заявками, гарантіями, виїздами і запчастинами. Мобільний доступ для виїзних інженерів.",
    metrics: [
      { v: "30", l: "інженерів" },
      { v: "−50%", l: "час реакції" },
      { v: "+25%", l: "задоволеність" },
    ],
  },
  {
    icon: Briefcase,
    industry: "B2B-послуги",
    title: "Облік проектів і часу для ІТ-компанії",
    desc: "Тайм-трекінг, проектна рентабельність, виставлення рахунків. Інтеграція з Jira і Google Workspace.",
    metrics: [
      { v: "60", l: "консультантів" },
      { v: "100%", l: "облік часу" },
      { v: "+22%", l: "маржа проектів" },
    ],
  },
];

export default function Cases() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-amber-500 text-sm font-semibold uppercase tracking-wider mb-3">Кейси</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Наші впровадження SAP Business One
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            Реальні проекти для українських компаній — від виробництва до сервісу. Цифри, терміни, результати.
          </p>
        </div>
      </section>

      {/* Cases grid */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {cases.map((c, i) => (
              <article key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-amber-300 transition-all">
                <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center">
                  <div className="absolute inset-0 opacity-30" style={{
                    backgroundImage: "radial-gradient(circle at 30% 50%, #f59e0b 0%, transparent 60%)",
                  }} />
                  <c.icon className="h-14 w-14 text-amber-500 relative" />
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-wider text-amber-600 font-semibold mb-2">{c.industry}</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3">{c.title}</h3>
                  <p className="text-slate-600 text-sm mb-5 leading-relaxed">{c.desc}</p>
                  <div className="grid grid-cols-3 gap-3 pt-5 border-t border-slate-100">
                    {c.metrics.map((m) => (
                      <div key={m.l} className="text-center">
                        <div className="text-xl font-bold text-amber-600">{m.v}</div>
                        <div className="text-[11px] text-slate-500 uppercase tracking-wider mt-1">{m.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Хочете подібний результат?</h2>
          <p className="text-lg text-slate-600 mb-8">
            Розкажіть про ваш бізнес — підготуємо кейс саме під вашу задачу.
          </p>
          <Link href="/konsultatsiya">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 h-12 px-8">
              Отримати консультацію <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
