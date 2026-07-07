import Link from "next/link";
import { Instagram, Mail, MapPin } from "lucide-react";

const footerLinks = {
  tenues: [
    { label: "Femme", href: "/tenues/femme" },
    { label: "Homme", href: "/tenues/homme" },
    { label: "Enfant", href: "/tenues/enfant" },
    { label: "Bijoux", href: "/bijoux" },
    { label: "Combos", href: "/combos" },
  ],
  informations: [
    { label: "Notre histoire", href: "/notre-histoire" },
    { label: "Services", href: "/services" },
    { label: "Comment ça marche", href: "/comment-ca-marche" },
    { label: "Témoignages", href: "/temoignages" },
    { label: "Galerie", href: "/galerie" },
  ],
  legal: [
    { label: "Conditions Générales de Location", href: "/cgl" },
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/politique-confidentialite" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-card">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-semibold text-gold">
              Sari en Seine
            </h3>
            <p className="text-sm text-muted-foreground">
              Location de tenues indiennes haut de gamme en Île-de-France
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <MapPin className="h-4 w-4 text-gold" />
              <span>Île-de-France & Grand Est</span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-gold">Tenues</h4>
            <ul className="space-y-2">
              {footerLinks.tenues.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-gold">Informations</h4>
            <ul className="space-y-2">
              {footerLinks.informations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-gold">Légal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex space-x-4">
              <a
                href="https://instagram.com/sarienseine"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-gold"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="mailto:contact@sarienseine.fr"
                className="text-muted-foreground transition-colors hover:text-gold"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gold/20 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Sari en Seine. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}