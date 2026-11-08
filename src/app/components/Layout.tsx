import { useState, useEffect } from "react"
import { Outlet, Link, useLocation } from "react-router"
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  TrendingDown,
} from "lucide-react"
import logoWhite from "@/imports/logo_usporasrozumem_w.png"

const SERVICES = [
  { label: "Hypotéky", href: "/sluzby/hypoteky" },
  { label: "Energie", href: "/sluzby/energie" },
  { label: "Pojištění", href: "/sluzby/pojisteni" },
  { label: "Dotace", href: "/sluzby/dotace" },
  { label: "Vorwerk / Thermomix a Kobold", href: "/sluzby/vorwerk" },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === "/"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [location.pathname])

  const navTextClass =
    !isHome || scrolled ? "text-foreground/70" : "text-white/80"
  const navBg =
    scrolled || !isHome
      ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
      : "bg-transparent"

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <ScrollToTop />

      {/* ── NAV ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      >
        <div
          className={`max-w-6xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ${
            isHome && !scrolled ? "h-24 md:h-16" : "h-16"
          }`}
        >
          <Link to="/">
            <img
              src={logoWhite}
              alt="Úspora s rozumem"
              className={`w-auto transition-all duration-300 ${
                isHome && !scrolled
                  ? "h-14 md:h-11 brightness-100"
                  : "h-9 md:h-11 brightness-0"
              }`}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-accent ${navTextClass}`}
              >
                Služby{" "}
                <ChevronDown
                  size={14}
                  className={`transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 pt-2 w-52">
                  <div className="bg-white rounded-xl shadow-lg border border-border py-2 overflow-hidden">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        className="block px-4 py-2.5 text-sm text-foreground/80 hover:bg-muted hover:text-accent transition-colors"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/o-martinovi"
              className={`text-sm font-medium transition-colors hover:text-accent ${navTextClass}`}
            >
              O Martinovi
            </Link>
            <Link
              to="/reference"
              className={`text-sm font-medium transition-colors hover:text-accent ${navTextClass}`}
            >
              Reference
            </Link>

            <a
              href="tel:+420606688288"
              className="ml-2 flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors whitespace-nowrap"
            >
              <Phone size={14} />
              606 688 288
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg ${
              scrolled || !isHome ? "text-foreground" : "text-white"
            }`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-border px-6 py-4 flex flex-col gap-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pt-2 pb-1">
              Služby
            </p>
            {SERVICES.map((s) => (
              <Link
                key={s.href}
                to={s.href}
                className="text-foreground/80 font-medium py-2 pl-2 hover:text-accent transition-colors"
              >
                {s.label}
              </Link>
            ))}
            <div className="border-t border-border my-2" />
            <Link
              to="/o-martinovi"
              className="text-foreground/80 font-medium py-2"
            >
              O Martinovi
            </Link>
            <Link
              to="/reference"
              className="text-foreground/80 font-medium py-2"
            >
              Reference
            </Link>
            <a
              href="tel:+420606688288"
              className="flex items-center gap-2 text-accent font-semibold mt-2 py-2"
            >
              <Phone size={16} /> 606 688 288
            </a>
          </div>
        )}
      </header>

      {/* ── PAGE CONTENT ── */}
      <Outlet />

      {/* ── FOOTER ── */}
      <footer className="bg-[#14233a] text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-1">
              <img
                src={logoWhite}
                alt="Úspora s rozumem"
                className="h-8 w-auto mb-4"
              />
              <p className="text-white/50 text-xs leading-relaxed">
                Vázaný zprostředkovatel pojištění (Broker Trust a.s.) a úvěrů
                (GOLEM FINANCE s.r.o.). IČ: 74976991
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">
                Služby
              </p>
              <div className="flex flex-col gap-2.5">
                {SERVICES.map((s) => (
                  <Link
                    key={s.href}
                    to={s.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">
                Web
              </p>
              <div className="flex flex-col gap-2.5">
                <Link
                  to="/"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  Úvod
                </Link>
                <Link
                  to="/o-martinovi"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  O Martinovi
                </Link>
                <Link
                  to="/reference"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  Reference
                </Link>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">
                Kontakt
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+420606688288"
                  className="flex items-center gap-2.5 text-white/70 hover:text-white text-sm transition-colors"
                >
                  <Phone size={14} /> +420 606 688 288
                </a>
                <a
                  href="mailto:martin.jindra@usporasrozumem.cz"
                  className="flex items-start gap-2.5 text-white/70 hover:text-white text-sm transition-colors"
                >
                  <Mail size={14} className="mt-0.5 shrink-0" />{" "}
                  martin.jindra@usporasrozumem.cz
                </a>
                <div className="flex items-start gap-2.5 text-white/50 text-sm">
                  <MapPin size={14} className="mt-0.5 shrink-0" />
                  <span>
                    Závodu Míru 241/70
                    <br />
                    360 17 Karlovy Vary
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-white/10 text-center text-white/30 text-xs">
            © {new Date().getFullYear()} Úspora s rozumem — Martin Jindra.
            Všechna práva vyhrazena.
          </div>
        </div>
      </footer>
    </div>
  )
}
