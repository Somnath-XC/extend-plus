import { FaFacebookF, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { siteHref } from "@/lib/site";
import logo from "./assets/xc-logo-full.webp";

/**
 * The v2 footer of the main BuyBack Guarantee app; its own-site links go to the main app (siteHref).
 */

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/Xtracoverdotcom/", Icon: FaFacebookF },
  { label: "X", href: "https://x.com/Xtracover_", Icon: FaXTwitter },
  { label: "Instagram", href: "https://www.instagram.com/xtracoverdotcom/", Icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/42777773/admin/", Icon: FaLinkedin },
  { label: "YouTube", href: "https://www.youtube.com/@xtracover8462", Icon: FaYoutube },
];

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "Services",
    links: [
      ["Sell Phone", "https://www.xtracover.com/sell"],
      ["Sell Apple iPhones", "https://www.xtracover.com/sell/mobiles/apple"],
      ["Buy Phones", "https://www.xtracover.com/buy-refurbished"],
      ["Buy Refurbished iPhones", "https://www.xtracover.com/buy-refurbished/mobiles/apple"],
      ["Register Warranty", "https://warranty.xtracover.com/register"],
    ],
  },
  {
    title: "Quick Links",
    links: [
      ["Buy BuyBack Guarantee", "/check"],
      ["Register Your Device", "/register"],
      ["How It Works", "/how-it-works"],
      ["My Orders", "/customer/orders"],
      ["My Claims", "/customer/claims"],
      ["Terms & Conditions", "/terms-and-conditions"],
    ],
  },
  {
    title: "Help & Support",
    links: [
      ["About Us", "https://www.xtracover.com/about-us"],
      ["FAQ", "https://www.xtracover.com/FAQ"],
      ["Contact Us", "https://www.xtracover.com/contact-us"],
    ],
  },
  {
    title: "Policy",
    links: [
      ["Privacy Policy", "https://www.xtracover.com/privacy-policy"],
      ["Warranty Policy", "https://www.xtracover.com/warranty-policy"],
      ["Cookie Policy", "https://www.xtracover.com/cookie-policy"],
      ["Return & Refund Policy", "https://www.xtracover.com/return-policy"],
      ["GDPR Privacy", "https://www.xtracover.com/gdpr-privacy"],
      ["Shipping Policy", "https://www.xtracover.com/shipping-policy"],
    ],
  },
];

export function FooterV2() {
  return (
    <footer className="site-footer">
      <div className="glow" style={{ opacity: 0.5 }} />
      <div className="container" style={{ position: "relative" }}>
        <div className="cols footer-cols-v2">
          <div>
            <span className="footer-logo">
              <img src={logo} alt="XtraCover. Reuse. Extend. Save." width={138} height={34} loading="lazy" decoding="async" />
            </span>
            <p style={{ marginTop: 16, maxWidth: 320 }}>
              BuyBack Guarantee locks a resale value for your phone or laptop on the day you buy the plan.
            </p>
            <h4 style={{ marginTop: 20 }}>Follow us</h4>
            <div className="footer-social">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              {c.links.map(([label, href]) =>
                href.startsWith("/") ? (
                  <a key={label} href={siteHref(href)}>{label}</a>
                ) : (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                ),
              )}
            </div>
          ))}
        </div>
        <div className="footer-base">
          <span>Copyright © {new Date().getFullYear()} XtraCover All rights reserved</span>
          <span>All prices include 18% GST</span>
        </div>
      </div>
    </footer>
  );
}
