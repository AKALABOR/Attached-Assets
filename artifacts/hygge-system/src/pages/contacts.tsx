import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export default function Contacts() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Контакти</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Готові обговорити ваш проект? Зв'яжіться з нами для консультації щодо впровадження SAP Business One.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Наші координати</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Офіс у Києві</h3>
                    <p className="text-slate-600">вул. Ділова 5, Бізнес-центр "Kyiv", Офіс 314<br/>03150, Київ, Україна</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Телефон</h3>
                    <p className="text-slate-600">
                      <a href="tel:+380440000000" className="hover:text-amber-600 transition-colors">+38 (044) 000-00-00</a><br/>
                      Пн-Пт: 09:00 - 18:00
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Email</h3>
                    <p className="text-slate-600">
                      <a href="mailto:hello@hyggesystem.com" className="hover:text-amber-600 transition-colors">hello@hyggesystem.com</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Підтримка існуючих клієнтів</h3>
                <p className="text-sm text-slate-600 mb-4">Для звернень щодо технічної підтримки використовуйте портал Service Desk або спеціальний email.</p>
                <a href="mailto:support@hyggesystem.com" className="text-sm font-bold text-amber-600 hover:text-amber-700">support@hyggesystem.com</a>
              </div>
            </div>

            {/* About Us snippet */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Про компанію Hygge System</h2>
              <div className="prose prose-slate max-w-none text-slate-600">
                <p className="text-lg leading-relaxed">
                  Ми — команда експертів, об'єднаних метою допомогти українському бізнесу стати більш ефективним, прозорим та конкурентним на міжнародній арені.
                </p>
                <p>
                  Будучи офіційним сертифікованим партнером SAP, ми спеціалізуємося виключно на рішенні SAP Business One. Це дозволяє нам мати глибоку експертизу в продукті та реалізовувати найскладніші проекти в стислі терміни.
                </p>
                <p>
                  Наш підхід ґрунтується на принципах «хюґе» — ми створюємо комфортні, безпечні та надійні системи управління, з якими приємно працювати вашій команді. Ніякого токсичного ПЗ. Тільки європейські стандарти якості.
                </p>
                <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-4">
                  <div className="inline-block px-4 py-2 font-medium text-slate-900 bg-slate-100 rounded-lg">
                    SAP Gold Partner
                  </div>
                  <div className="inline-block px-4 py-2 font-medium text-slate-900 bg-slate-100 rounded-lg">
                    10+ років на ринку
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
