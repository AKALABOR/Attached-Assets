import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function Consultation() {
  return (
    <Layout>
      <section className="bg-slate-50 min-h-[calc(100vh-64px)] py-12 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-slate-200">
            
            {/* Left side - Info */}
            <div className="lg:w-2/5 bg-slate-900 p-10 md:p-16 text-white flex flex-col justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Безкоштовний аудит</h1>
                <p className="text-slate-300 mb-10 leading-relaxed text-lg">
                  Залиште заявку, і наші експерти зв'яжуться з вами протягом робочого дня для обговорення ваших завдань.
                </p>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 shrink-0" />
                    <div>
                      <h3 className="font-bold text-white mb-1">Оцінка процесів</h3>
                      <p className="text-sm text-slate-400">Аналіз поточної системи обліку</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 shrink-0" />
                    <div>
                      <h3 className="font-bold text-white mb-1">Демонстрація</h3>
                      <p className="text-sm text-slate-400">Показ SAP Business One для вашої галузі</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 shrink-0" />
                    <div>
                      <h3 className="font-bold text-white mb-1">Попередня оцінка</h3>
                      <p className="text-sm text-slate-400">Бюджет та терміни впровадження</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-16 pt-8 border-t border-slate-800">
                <p className="text-sm text-slate-400">
                  Маєте термінове питання?<br/>
                  Телефонуйте: <a href="tel:+380440000000" className="text-white font-medium hover:text-amber-500">+38 (044) 000-00-00</a>
                </p>
              </div>
            </div>

            {/* Right side - Form */}
            <div className="lg:w-3/5 p-10 md:p-16">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Розкажіть про ваш бізнес</h2>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Ім'я та Прізвище</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-colors" 
                      placeholder="Олександр Коваленко" 
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">Назва компанії</label>
                    <input 
                      type="text" 
                      id="company" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-colors" 
                      placeholder="ТОВ СпецТрейд" 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Номер телефону</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-colors" 
                      placeholder="+380" 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-colors" 
                      placeholder="oleksandr@company.com" 
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="system" className="block text-sm font-medium text-slate-700 mb-2">Яку систему використовуєте зараз?</label>
                  <select 
                    id="system" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-colors appearance-none"
                  >
                    <option value="" disabled selected>Оберіть варіант</option>
                    <option value="1c">1С / BAS</option>
                    <option value="excel">Excel / Google Sheets</option>
                    <option value="other">Інша система</option>
                    <option value="none">Поки нічого не використовуємо</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Коротко про ваше завдання (опціонально)</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-colors resize-none" 
                    placeholder="Наприклад: Хочемо перейти з 1С до кінця року, маємо 20 користувачів..." 
                  ></textarea>
                </div>

                <div className="pt-4">
                  <Button type="button" size="lg" className="w-full bg-amber-500 hover:bg-amber-600 text-white h-14 text-lg font-medium border-0 rounded-xl shadow-lg shadow-amber-500/20">
                    Надіслати заявку
                  </Button>
                </div>
                <p className="text-center text-xs text-slate-500 mt-4">
                  Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних.
                </p>
              </form>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
