import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

type NavItem = {
  name: string;
  href?: string;
  children?: { name: string; href: string }[];
};

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const [location] = useLocation();

  const navigation: NavItem[] = [
    { name: "Головна", href: "/" },
    {
      name: "Програми",
      children: [
        { name: "SAP Business One", href: "/sap-business-one" },
        { name: "Перехід з 1С", href: "/perehid-z-1c" },
      ],
    },
    {
      name: "Про нас",
      children: [
        { name: "Кейси", href: "/keysy" },
        { name: "Контакти", href: "/kontakty" },
        { name: "Блог", href: "/blog" },
      ],
    },
  ];

  const isActive = (item: NavItem): boolean => {
    if (item.href && location === item.href) return true;
    if (item.children) return item.children.some((c) => location === c.href);
    return false;
  };

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans bg-slate-50">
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
            {navigation.map((item) =>
              item.children ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 transition-colors hover:text-amber-600 ${
                      isActive(item) ? "text-amber-600" : "text-slate-600"
                    }`}
                  >
                    {item.name}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {openDropdown === item.name && (
                    <div className="absolute top-full left-0 pt-2 min-w-[220px]">
                      <div className="bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block px-4 py-3 text-sm hover:bg-amber-50 hover:text-amber-700 transition-colors ${
                              location === child.href ? "bg-amber-50 text-amber-700" : "text-slate-700"
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href!}
                  className={`transition-colors hover:text-amber-600 ${
                    isActive(item) ? "text-amber-600" : "text-slate-600"
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/konsultatsiya">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white border-0">
                Отримати консультацію <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navigation.map((item) =>
                item.children ? (
                  <div key={item.name}>
                    <button
                      onClick={() =>
                        setMobileExpanded((p) => ({ ...p, [item.name]: !p[item.name] }))
                      }
                      className={`w-full flex items-center justify-between text-base font-medium p-3 rounded-md ${
                        isActive(item) ? "text-amber-600" : "text-slate-700"
                      }`}
                    >
                      {item.name}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileExpanded[item.name] ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileExpanded[item.name] && (
                      <div className="pl-4 flex flex-col gap-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`text-sm p-2 pl-3 rounded-md border-l-2 ${
                              location === child.href
                                ? "border-amber-500 text-amber-600 bg-amber-50"
                                : "border-slate-200 text-slate-600"
                            }`}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href!}
                    className={`text-base font-medium p-3 rounded-md ${
                      isActive(item) ? "bg-amber-50 text-amber-600" : "text-slate-700"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              )}
              <div className="pt-3 mt-2 border-t border-slate-100">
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

      <main className="flex-1">{children}</main>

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
              Впровадження, налаштування та підтримка SAP Business One для українського бізнесу.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Програми</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/sap-business-one" className="hover:text-amber-500 transition-colors">SAP Business One</Link></li>
              <li><Link href="/perehid-z-1c" className="hover:text-amber-500 transition-colors">Перехід з 1С</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Про нас</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/keysy" className="hover:text-amber-500 transition-colors">Кейси</Link></li>
              <li><Link href="/kontakty" className="hover:text-amber-500 transition-colors">Контакти</Link></li>
              <li><Link href="/blog" className="hover:text-amber-500 transition-colors">Блог</Link></li>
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
            <span className="text-amber-500">SAP Silver Partner</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
