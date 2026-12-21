import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/data/business";

const socialLinks = [
  { label: "Instagram", href: BUSINESS.instagramUrl, icon: "instagram" },
  { label: "LinkedIn", href: BUSINESS.linkedinUrl, icon: "linkedin" },
  { label: "WhatsApp", href: BUSINESS.whatsappUrl, icon: "whatsapp" },
] as const;

function SocialIcon({ name }: { name: (typeof socialLinks)[number]["icon"] }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="icon-fill" cx="17.5" cy="6.7" r="1" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v6M8 7.5v.5M12 17v-6M12 13a2.5 2.5 0 0 1 5 0v4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.7Z" />
      <path d="M9 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .3.1.4.4l.8 1.8c.1.2.1.4 0 .5l-.6.7c-.2.2-.2.3-.1.5.6 1 1.4 1.8 2.5 2.3.2.1.4.1.5-.1l.8-.9c.2-.2.3-.2.5-.1l1.7.8c.2.1.3.2.3.4 0 .3-.2 1.2-.8 1.6-.5.4-1.1.6-1.8.5-1-.1-2.2-.6-3.7-1.9-1.2-1-2.1-2.4-2.4-3.3-.3-.9 0-1.7.7-2.8Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-main">
        <div>
          <Link href="/" aria-label="CookOnStay home" className="footer-logo-link">
            <Image
              src="/images/cookonstay-logo.webp"
              alt="CookOnStay – It Feels Like Home"
              width={110}
              height={110}
              quality={95}
            />
          </Link>
          <p className="footer-tagline">{BUSINESS.tagline}</p>
          <p className="footer-copy">
            Serving fresh homemade South Indian food in Periyar, Madurai since{" "}
            <strong>{BUSINESS.sinceYear}</strong>. Counter takeaway (Online
            Payment &amp; Cash on Takeaway / COT) &amp; available on Zomato.
          </p>
        </div>

        <div className="footer-col">
          <h2>Business &amp; Licences</h2>
          <ul className="footer-list">
            <li>
              <strong>Kitchen Address</strong>
              <span>{BUSINESS.address}</span>
            </li>
            <li>
              <strong>Shop &amp; Takeaway Hours</strong>
              <span>{BUSINESS.hoursLabel}</span>
            </li>
            <li>
              <strong>FSSAI Licence No.</strong>
              <span>{BUSINESS.fssai}</span>
            </li>
            <li>
              <strong>MSME (Udyam Reg.)</strong>
              <span>{BUSINESS.msme}</span>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>Explore &amp; Contact</h2>
          <ul className="footer-list">
            <li>
              <strong>What We Serve</strong>
              <Link href="/products">Browse All Homemade Items</Link>
            </li>
            <li>
              <strong>Phone / WhatsApp</strong>
              <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <strong>Email Support</strong>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </li>
            <li>
              <strong>Zomato Partner</strong>
              <a href={BUSINESS.zomatoUrl} target="_blank" rel="noreferrer">
                Order on Zomato (Periyar, Madurai) ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>Stay Connected</h2>
          <p className="footer-copy">
            Follow {BUSINESS.name} for daily evening batches, fresh batter, and
            Madurai kitchen updates.
          </p>
          <div className="social-links">
            {socialLinks.map((social) => (
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                key={social.label}
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>
          <Link
            href="/order"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "#f4d498",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            Visit &amp; Takeaway Info <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p style={{ margin: 0 }}>
            © {BUSINESS.sinceYear}–{new Date().getFullYear()} {BUSINESS.name} ·
            Madurai. Since {BUSINESS.sinceYear}.
          </p>
          <nav className="footer-legal-links" aria-label="Legal policies">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link href="/refund-policy">Refund Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
