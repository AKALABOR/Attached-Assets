import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, TrendingUp, BarChart3, Database, Workflow, XCircle, ChevronRight, Settings, Users, Server, BookOpen } from "lucide-react";
import { Link } from "wouter";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Modern office" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-block px-3 py-1 mb-6 text-sm font-medium tracking-wider text-amber-400 border border-amber-500/30 rounded-full bg-amber-500/10 backdrop-blur-sm">
                SAP SILVER PARTNER В УКРАЇНІ
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
                Масштабуйте бізнес без <span className="text-amber-500">хаосу</span> в обліку
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
                Ми допомагаємо українським компаніям перейти з 1С/BAS на міжнародну ERP-систему SAP Business One. Надійно, прозоро, з прицілом на європейські ринки.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/konsultatsiya">
                  <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white w-full sm:w-auto h-14 px-8 text-base font-medium border-0">
                    Отримати консультацію
                  </Button>
                </Link>
                <Link href="/sap-business-one">
                  <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800 w-full sm:w-auto h-14 px-8 text-base">
                    Більше про SAP B1
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-slate-800 border-b border-slate-700 py-8 relative z-20 shadow-xl">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div {...fadeIn}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">10+</div>
              <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">років досвіду</div>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.1 }}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">50+</div>
              <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">успішних проектів</div>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">100+</div>
              <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">задоволених клієнтів</div>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
              <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-1">100%</div>
              <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">відмова від 1С</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Business Problems */}
      <section className="py-20 md:py-32 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto text-center mb-16" {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Чому бізнес переростає 1С/BAS?</h2>
            <p className="text-lg text-slate-600">
              Коли компанія зростає, старі системи стають гальмом. Вони вимагають постійних доопрацювань і не дають цілісної картини.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Workflow className="h-8 w-8 text-rose-500" />,
                title: "Хаос в процесах",
                desc: "Дані розкидані по різних базах, таблицях Excel та месенджерах. Відсутність єдиного джерела правди."
              },
              {
                icon: <XCircle className="h-8 w-8 text-rose-500" />,
                title: "Помилки в даних",
                desc: "Ручне перенесення інформації між відділами призводить до дублювання та критичних помилок."
              },
              {
                icon: <Database className="h-8 w-8 text-rose-500" />,
                title: "Обмеження масштабу",
                desc: "Система не витримує збільшення кількості операцій, гальмує і потребує постійної підтримки."
              },
              {
                icon: <Shield className="h-8 w-8 text-rose-500" />,
                title: "Токсична залежність",
                desc: "Використання російського ПЗ несе репутаційні та безпекові ризики для вашого бізнесу."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mb-4 bg-rose-50 w-16 h-16 rounded-lg flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SAP Business One Solution */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div className="flex-1" {...fadeIn}>
              <div className="inline-block px-3 py-1 mb-6 text-sm font-medium text-amber-600 bg-amber-50 rounded-full">
                РІШЕННЯ
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
                SAP Business One — єдина система для управління всім бізнесом
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Доступна та потужна ERP-система від світового лідера, створена спеціально для малого та середнього бізнесу. Вона об'єднує фінанси, продажі, закупівлі, виробництво та склад в єдиний механізм.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Міжнародні стандарти обліку та звітності",
                  "Готовність до виходу на європейські ринки",
                  "Прозорість та контроль на всіх рівнях",
                  "Масштабованість без необхідності заміни системи"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/sap-business-one">
                <Button className="bg-slate-900 hover:bg-slate-800 text-white">
                  Дізнатись можливості <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            
            <motion.div className="flex-1" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src="/erp-abstract.png" alt="SAP Business One Interface representation" className="w-full h-auto" />
                <div className="absolute inset-0 border border-slate-900/10 rounded-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-32 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mb-16" {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Повний цикл послуг</h2>
            <p className="text-lg text-slate-400">
              Ми не просто продаємо ліцензії. Ми занурюємося в процеси вашого бізнесу і налаштовуємо систему так, щоб вона працювала на вас.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Settings className="h-6 w-6 text-amber-500" />,
                title: "Впровадження",
                desc: "Аналіз процесів, налаштування та запуск системи \"під ключ\" без зупинки бізнесу."
              },
              {
                icon: <Workflow className="h-6 w-6 text-amber-500" />,
                title: "Налаштування",
                desc: "Адаптація SAP Business One під специфіку вашої галузі та унікальні процеси."
              },
              {
                icon: <Server className="h-6 w-6 text-amber-500" />,
                title: "Інтеграції",
                desc: "Зв'язок SAP з вашим сайтом, CRM, логістичними операторами та іншими сервісами."
              },
              {
                icon: <Users className="h-6 w-6 text-amber-500" />,
                title: "Підтримка",
                desc: "Навчання команди, технічна підтримка та розвиток системи разом з вашим бізнесом."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                <Link href="/poslugy" className="inline-flex items-center mt-6 text-sm font-medium text-amber-400 hover:text-amber-300">
                  Детальніше <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SAP vs 1C Table */}
      <section className="py-20 md:py-32 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center max-w-3xl mx-auto mb-16" {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">SAP Business One vs 1С/BAS</h2>
            <p className="text-lg text-slate-600">
              Чому український бізнес масово відмовляється від застарілих рішень
            </p>
          </motion.div>

          <motion.div 
            className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200"
            {...fadeIn}
          >
            <div className="grid grid-cols-3 bg-slate-100 text-slate-900 font-bold p-6 border-b border-slate-200">
              <div className="col-span-1">Критерій</div>
              <div className="col-span-1 text-center text-amber-600 text-lg">SAP Business One</div>
              <div className="col-span-1 text-center text-slate-500">1С / BAS</div>
            </div>
            
            {[
              { label: "Походження", sap: "Німеччина (Міжнародний стандарт)", bas: "Росія (Токсичне ПЗ)" },
              { label: "Архітектура", sap: "Єдине ядро ERP", sapColor: "text-slate-900", bas: "Клаптева автоматизація" },
              { label: "Масштабованість", sap: "Висока (глобальний ринок)", sapColor: "text-slate-900", bas: "Обмежена (локальний ринок)" },
              { label: "Швидкодія баз даних", sap: "SAP HANA (In-memory, миттєво)", sapColor: "text-slate-900", bas: "Традиційні SQL (повільніше)" },
              { label: "Оновлення", sap: "Централізовані, без збоїв", sapColor: "text-slate-900", bas: "Складні, вимагають програміста" },
              { label: "Прозорість обліку", sap: "100% прозорість для аудиторів", sapColor: "text-emerald-600 font-medium", bas: "Допускає маніпуляції" },
            ].map((row, i) => (
              <div key={i} className={`grid grid-cols-3 p-6 border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                <div className="col-span-1 font-medium text-slate-700">{row.label}</div>
                <div className={`col-span-1 text-center font-medium ${row.sapColor || 'text-slate-900'}`}>{row.sap}</div>
                <div className="col-span-1 text-center text-slate-500">{row.bas}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto text-center mb-16" {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Як ми працюємо</h2>
            <p className="text-lg text-slate-600">
              Прозорий та контрольований процес впровадження за міжнародною методологією.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-slate-200"></div>
            
            {[
              { step: "01", title: "Аудит", desc: "Вивчаємо ваші процеси, знаходимо вузькі місця, визначаємо цілі автоматизації." },
              { step: "02", title: "Проектування", desc: "Створюємо детальну модель майбутньої системи та узгоджуємо архітектуру." },
              { step: "03", title: "Впровадження", desc: "Налаштовуємо систему, переносимо дані, інтегруємо з іншими сервісами." },
              { step: "04", title: "Запуск та підтримка", desc: "Навчаємо персонал, запускаємо в промислову експлуатацію, надаємо підтримку." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className="relative z-10 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-100 shadow-sm flex items-center justify-center mb-6 text-2xl font-bold text-amber-500">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="py-20 md:py-32 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <motion.div className="max-w-2xl" {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Експертиза</h2>
              <p className="text-lg text-slate-600">Практичні поради щодо автоматизації бізнесу.</p>
            </motion.div>
            <Link href="/blog" className="hidden md:flex items-center text-amber-600 font-medium hover:text-amber-700 transition-colors">
              Всі статті <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Як правильно підготуватися до переходу з 1С на SAP Business One",
                category: "Впровадження",
                date: "12 Травня 2024"
              },
              {
                title: "Скільки коштує впровадження ERP: приховані витрати та реальні бюджети",
                category: "Фінанси",
                date: "05 Квітня 2024"
              },
              {
                title: "5 ознак того, що ваш бізнес потребує повноцінної ERP системи",
                category: "Управління",
                date: "28 Березня 2024"
              }
            ].map((post, i) => (
              <motion.div 
                key={i}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="h-48 bg-slate-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-slate-800/10 group-hover:bg-transparent transition-colors z-10" />
                  <img src="/consulting.png" alt="Consulting" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                    <span className="font-medium text-amber-600">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 group-hover:text-amber-600 transition-colors">
                    {post.title}
                  </h3>
                  <Link href="/blog" className="inline-flex items-center text-sm font-medium text-slate-700 hover:text-amber-600">
                    Читати <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link href="/blog">
              <Button variant="outline" className="w-full">Всі статті</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-3xl p-8 md:p-16 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Безкоштовний аудит бізнес-процесів</h2>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                Залиште заявку, і наші експерти проаналізують ваші поточні процеси та запропонують оптимальний план міграції на SAP Business One.
              </p>
            </div>
            
            <form className="max-w-2xl mx-auto space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1.5">Ім'я</label>
                  <input type="text" id="name" className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-shadow" placeholder="Ваше ім'я" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1.5">Телефон або Email</label>
                  <input type="text" id="phone" className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-shadow" placeholder="+38 (000) 000-00-00" />
                </div>
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-1.5">Компанія</label>
                <input type="text" id="company" className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-shadow" placeholder="Назва компанії" />
              </div>
              <div className="pt-4">
                <Button type="button" size="lg" className="w-full bg-amber-500 hover:bg-amber-600 text-white h-14 text-base font-medium border-0">
                  Замовити аудит
                </Button>
              </div>
              <p className="text-center text-xs text-slate-500 mt-4">
                Натискаючи кнопку, ви погоджуєтесь з політикою конфіденційності.
              </p>
            </form>
          </div>
        </div>
      </section>

    </Layout>
  );
}
