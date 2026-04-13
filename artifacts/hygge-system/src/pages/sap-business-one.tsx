import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Shield, Layers, Globe, Zap, BarChart, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function SapBusinessOne() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">SAP Business One</h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              Повноцінна система управління підприємством (ERP), створена спеціально для компаній малого та середнього бізнесу. Єдина платформа для контролю всього підприємства.
            </p>
            <Link href="/konsultatsiya">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white h-14 px-8 text-base">
                Отримати консультацію
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">Що таке SAP Business One?</h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  На відміну від бухгалтерських програм (таких як 1С/BAS) або точкових рішень, SAP Business One забезпечує управління всім бізнесом в рамках єдиної системи.
                </p>
                <p>
                  Рішення охоплює фінансове управління, продажі, відносини з клієнтами, закупівлі, управління запасами та виробництвом, а також звітність та аналітику.
                </p>
                <p>
                  SAP Business One дозволяє відмовитися від безлічі розрізнених систем, усуваючи дублювання даних і помилки, що виникають при ручному перенесенні інформації.
                </p>
              </div>
            </div>
            <div className="flex-1">
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Для кого це рішення:</h3>
                <ul className="space-y-4">
                  {[
                    "Виробничі підприємства",
                    "Оптова та роздрібна торгівля",
                    "Сфера послуг та консалтинг",
                    "Агробізнес",
                    "Логістика та дистрибуція"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <CheckCircle2 className="h-5 w-5 text-amber-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Functionality */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Ключовий функціонал</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Все необхідне для ефективного управління в єдиній системі.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart className="h-8 w-8 text-slate-900" />,
                title: "Фінансовий облік",
                desc: "Автоматизація базових бухгалтерських операцій, управління грошовими потоками, банківськими операціями та звірянням рахунків."
              },
              {
                icon: <Users className="h-8 w-8 text-slate-900" />,
                title: "Продажі та CRM",
                desc: "Управління процесом продажів від першого контакту до закриття угоди, післяпродажного обслуговування та підтримки."
              },
              {
                icon: <Layers className="h-8 w-8 text-slate-900" />,
                title: "Закупівлі та склад",
                desc: "Оптимізація закупівель, точний облік запасів в режимі реального часу, управління надходженнями та обробка повернень."
              },
              {
                icon: <Zap className="h-8 w-8 text-slate-900" />,
                title: "Виробництво",
                desc: "Специфікації матеріалів (BOM), виробничі замовлення, прогнозування потреб в матеріалах (MRP)."
              },
              {
                icon: <Globe className="h-8 w-8 text-slate-900" />,
                title: "Аналітика та звіти",
                desc: "Потужні інструменти створення звітів, інтерактивні панелі (дашборди) для прийняття рішень на основі даних."
              },
              {
                icon: <Shield className="h-8 w-8 text-slate-900" />,
                title: "Безпека та адміністрування",
                desc: "Гнучке налаштування прав доступу, аудит змін, відповідність міжнародним стандартам безпеки даних."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                <div className="mb-5">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 tracking-tight">Переваги використання SAP Business One</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="p-6">
              <div className="text-amber-500 text-5xl font-bold mb-4">01</div>
              <h3 className="text-xl font-bold mb-2">Швидке впровадження</h3>
              <p className="text-slate-400">Система готова до роботи набагато швидше за важкі корпоративні ERP.</p>
            </div>
            <div className="p-6">
              <div className="text-amber-500 text-5xl font-bold mb-4">02</div>
              <h3 className="text-xl font-bold mb-2">Масштабованість</h3>
              <p className="text-slate-400">Система зростає разом з вашим бізнесом без необхідності повної заміни.</p>
            </div>
            <div className="p-6">
              <div className="text-amber-500 text-5xl font-bold mb-4">03</div>
              <h3 className="text-xl font-bold mb-2">Міжнародність</h3>
              <p className="text-slate-400">Підтримка 28 мов, локалізація для 50+ країн світу.</p>
            </div>
            <div className="p-6">
              <div className="text-amber-500 text-5xl font-bold mb-4">04</div>
              <h3 className="text-xl font-bold mb-2">ROI</h3>
              <p className="text-slate-400">Швидке повернення інвестицій завдяки оптимізації процесів.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">Готові трансформувати свій бізнес?</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Отримайте детальну демонстрацію можливостей SAP Business One саме для вашої галузі.
          </p>
          <Link href="/konsultatsiya">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white h-14 px-10 text-lg">
              Замовити демо системи <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
