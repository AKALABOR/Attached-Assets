import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const navigation = [
    { name: "Головна", href: "/" },
    { name: "SAP Business One", href: "/sap-business-one" },
    { name: "Послуги", href: "/poslugy" },
    { name: "Блог", href: "/blog" },
    { name: "Контакти", href: "/kontakty" },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-amber-500 transform rotate-45" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">Hygge System</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors hover:text-amber-600 ${
                  location === item.href ? "text-amber-600" : "text-slate-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/konsultatsiya">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white border-0">
                Отримати консультацію <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-base font-medium p-2 rounded-md ${
                    location === item.href
                      ? "bg-slate-50 text-amber-600"
                      : "text-slate-600"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-100">
                <Link href="/konsultatsiya" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white border-0">
                    Отримати консультацію
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 md:py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-amber-500 transform rotate-45" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Hygge System</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Впровадження, налаштування та підтримка SAP Business One для українського бізнесу. Ми допомагаємо компаніям масштабуватися.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Рішення</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/sap-business-one" className="hover:text-amber-500 transition-colors">SAP Business One</Link></li>
              <li><Link href="/poslugy" className="hover:text-amber-500 transition-colors">Впровадження ERP</Link></li>
              <li><Link href="/poslugy" className="hover:text-amber-500 transition-colors">Перехід з 1С/BAS</Link></li>
              <li><Link href="/poslugy" className="hover:text-amber-500 transition-colors">Інтеграції</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Компанія</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/kontakty" className="hover:text-amber-500 transition-colors">Про нас</Link></li>
              <li><Link href="/blog" className="hover:text-amber-500 transition-colors">Блог</Link></li>
              <li><Link href="/kontakty" className="hover:text-amber-500 transition-colors">Контакти</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Контакти</h3>
            <ul className="space-y-2 text-sm">
              <li>м. Київ, вул. Ділова 5</li>
              <li><a href="mailto:hello@hyggesystem.com" className="hover:text-amber-500 transition-colors">hello@hyggesystem.com</a></li>
              <li><a href="tel:+380440000000" className="hover:text-amber-500 transition-colors">+38 (044) 000-00-00</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between">
          <p>© {new Date().getFullYear()} Hygge System. Всі права захищені.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="text-amber-500">SAP Gold Partner</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
