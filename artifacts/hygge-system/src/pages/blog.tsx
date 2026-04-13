import { Layout } from "@/components/layout";
import { ChevronRight } from "lucide-react";
import { Link } from "wouter";

const posts = [
  {
    title: "Як правильно підготуватися до переходу з 1С на SAP Business One",
    category: "Впровадження",
    date: "12 Травня 2024",
    desc: "Покроковий план для власників бізнесу: з чого почати, як підготувати команду та уникнути типових помилок при зміні ERP-системи.",
    readTime: "5 хв"
  },
  {
    title: "Скільки коштує впровадження ERP: приховані витрати та реальні бюджети",
    category: "Фінанси",
    date: "05 Квітня 2024",
    desc: "Розбираємо складові вартості впровадження SAP Business One: ліцензії, послуги, інфраструктура та супровід.",
    readTime: "8 хв"
  },
  {
    title: "5 ознак того, що ваш бізнес потребує повноцінної ERP системи",
    category: "Управління",
    date: "28 Березня 2024",
    desc: "Коли Excel та 1С стають гальмом для розвитку бізнесу. Як розпізнати момент, коли час переходити на серйозну систему.",
    readTime: "4 хв"
  },
  {
    title: "Хмарний чи локальний сервер для SAP: що обрати?",
    category: "Інфраструктура",
    date: "15 Березня 2024",
    desc: "Порівняння варіантів розгортання SAP Business One. Переваги та недоліки Cloud та On-Premise рішень для українських реалій.",
    readTime: "6 хв"
  },
  {
    title: "SAP HANA vs MS SQL: чому бази даних in-memory змінюють правила гри",
    category: "Технології",
    date: "02 Березня 2024",
    desc: "Що таке SAP HANA і чому ця технологія дозволяє отримувати аналітику в реальному часі без затримок системи.",
    readTime: "7 хв"
  },
  {
    title: "Автоматизація складу в SAP Business One",
    category: "Логістика",
    date: "20 Лютого 2024",
    desc: "Як налаштувати адресне зберігання, оптимізувати комплектацію та позбутися пересортиці.",
    readTime: "5 хв"
  }
];

export default function Blog() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Блог та Експертиза</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Практичні поради, кейси та аналітика щодо впровадження ERP-систем та оптимізації бізнес-процесів.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <article 
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-all flex flex-col"
              >
                <div className="h-48 bg-slate-200 w-full flex items-center justify-center text-slate-400">
                  <span className="font-medium text-slate-500">Image Placeholder</span>
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <span className="font-semibold text-amber-600">{post.category}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime} читання</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 mb-6 flex-1 line-clamp-3">
                    {post.desc}
                  </p>
                  <Link href="#" className="inline-flex items-center text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors mt-auto">
                    Читати статтю <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          
          <div className="mt-16 flex justify-center">
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50" disabled>
                <ChevronRight className="h-4 w-4 rotate-180" />
              </button>
              <button className="w-10 h-10 rounded-lg bg-slate-900 text-white font-medium flex items-center justify-center">
                1
              </button>
              <button className="w-10 h-10 rounded-lg border border-slate-200 font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center">
                2
              </button>
              <button className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
