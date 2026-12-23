import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { useCustomerAuth } from "@/hooks/useCustomerAuth";
import { EASE, Icon } from "./ui";
import { siteHref } from "@/lib/site";
import logo from "./assets/xc-logo-full.webp";

/**
 * The v2 header of the main BuyBack Guarantee app. Every nav destination is a page of the main app,
 * so links go there via siteHref (this project serves only the Extend+ page).
 * Sign-in state is read from the same localStorage keys, so it is shared when both apps run on one domain.
 */

const PROFILE_LINKS = [
  { href: "/customer/orders", label: "My Orders" },
  { href: "/customer/claims", label: "My Claims" },
  { href: "/customer/address", label: "Manage Addresses" },
];

/** An <a> that runs an action instead of navigating, so the design's anchor-based CSS applies. */
const action = (fn: () => void) => (e: ReactMouseEvent) => {
  e.preventDefault();
  fn();
};

export function HeaderV2() {
  const navigate = (path: string) => window.location.assign(siteHref(path));
  const { isAuthenticated, logout } = useCustomerAuth();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  openRef.current = open;
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) {
        setHidden(y > 120 && y > last && !openRef.current);
        last = y;
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!accountOpen) return;
    const onDown = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) setAccountOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAccountOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [accountOpen]);

  const goProtected = (path: string) => {
    setAccountOpen(false);
    setOpen(false);
    if (isAuthenticated) return navigate(path);
    navigate(`/customer/login?redirect=${encodeURIComponent(path)}`);
  };

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    setOpen(false);
    navigate("/");
  };

  const signIn = () => {
    setAccountOpen(false);
    setOpen(false);
    navigate("/customer/login");
  };

  const NAV: { label: string; to?: string; href?: string; onClick?: () => void }[] = [
    { label: "Home", to: "/" },
    { label: "Buy", to: "/check" },
    { label: "Register", to: "/register" },
    { label: "How it works", to: "/how-it-works" },
    { label: "Contact us", href: "https://www.xtracover.com/contact-us" },
  ];

  const renderLink = (n: (typeof NAV)[number], onDone?: () => void, mobile = false) => {
    const inner = (
      <>
        {n.label}
        {mobile && <Icon name="chevron_right" />}
      </>
    );
    if (n.to) {
      return (
        <a key={n.label} href={siteHref(n.to)} onClick={onDone}>
          {inner}
        </a>
      );
    }
    if (n.href) {
      return (
        <a key={n.label} href={n.href} target="_blank" rel="noopener noreferrer" onClick={onDone}>
          {inner}
        </a>
      );
    }
    return (
      <a key={n.label} href="#" role="button" onClick={action(() => { onDone?.(); n.onClick?.(); })}>
        {inner}
      </a>
    );
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""} ${hidden ? "is-hidden" : ""}`}>
        <div className="container inner">
          <a href={siteHref("/")} className="brand" aria-label="XtraCover BuyBack Guarantee home">
            <img src={logo} alt="XtraCover. Reuse. Extend. Save." width={138} height={34} decoding="async" />
            <span className="tag">BuyBack Guarantee</span>
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => renderLink(n))}
          </nav>
          <div className="header-actions">
            <div className="account" ref={accountRef}>
              <button className="icon-btn account-btn" aria-label="Account" aria-haspopup="menu" aria-expanded={accountOpen} onClick={() => setAccountOpen((o) => !o)}>
                <Icon name="person" />
                <Icon name="expand_more" />
              </button>
              {accountOpen && (
                <div className="account-menu" role="menu">
                  {!isAuthenticated && (
                    <>
                      <a className="signin" href="#" role="menuitem" onClick={action(signIn)}>Sign In</a>
                      <hr />
                    </>
                  )}
                  {PROFILE_LINKS.map((l) => (
                    <a key={l.label} href="#" role="menuitem" onClick={action(() => goProtected(l.href))}>{l.label}</a>
                  ))}
                  {isAuthenticated && (
                    <>
                      <hr />
                      <a href="#" role="menuitem" style={{ color: "var(--status-danger)" }} onClick={action(handleLogout)}>Sign Out</a>
                    </>
                  )}
                </div>
              )}
            </div>
            <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
        <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
        <AnimatePresence>
          {open && (
            <motion.nav className="mobile-nav" aria-label="Mobile" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3, ease: EASE }}>
              {NAV.map((n) => renderLink(n, () => setOpen(false), true))}
              {isAuthenticated ? (
                <>
                  {PROFILE_LINKS.map((l) => (
                    <a key={l.label} href="#" onClick={action(() => goProtected(l.href))}>{l.label} <Icon name="chevron_right" /></a>
                  ))}
                  <a href="#" style={{ color: "var(--status-danger)" }} onClick={action(handleLogout)}>Sign Out <Icon name="logout" /></a>
                </>
              ) : (
                <a href="#" onClick={action(signIn)}>Sign In <Icon name="chevron_right" /></a>
              )}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
