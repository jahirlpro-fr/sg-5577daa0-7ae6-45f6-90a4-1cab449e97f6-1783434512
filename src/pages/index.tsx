import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Sparkles, Heart, Calendar, Star } from "lucide-react";

const categories = [
  {
    title: "Femme",
    href: "/tenues/femme",
    description: "Saree, Lehenga, Salwar Kameez",
    image: "/generated/hero-femme.png",
  },
  {
    title: "Homme",
    href: "/tenues/homme",
    description: "Sherwani, Kurta",
    image: "/generated/hero-homme.png",
  },
  {
    title: "Enfant",
    href: "/tenues/enfant",
    description: "Collections enfants",
    image: null,
  },
  {
    title: "Bijoux",
    href: "/bijoux",
    description: "Parures traditionnelles",
    image: null,
  },
  {
    title: "Combos",
    href: "/combos",
    description: "Tenues assorties",
    image: null,
  },
];

const features = [
  {
    icon: Sparkles,
    title: "Haut de gamme",
    description: "Sélection exclusive de tenues indiennes d'exception",
  },
  {
    icon: Heart,
    title: "Essayage en showroom",
    description: "Rendez-vous personnalisé pour trouver la tenue parfaite",
  },
  {
    icon: Calendar,
    title: "Location présentielle",
    description: "Remise et retour en main propre, zéro envoi postal",
  },
];

export default function HomePage() {
  return (
    <Layout>
      <SEO
        title="Sari en Seine — Location de tenues indiennes haut de gamme"
        description="Location de tenues indiennes d'exception en Île-de-France. Saree, Lehenga, Sherwani. Essayage en showroom, service personnalisé."
        image="/generated/hero-home.png"
      />

      <section className="hero-section">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/generated/hero-home.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black/60 via-deep-black/40 to-deep-black" />
        </div>

        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-gold mb-6 animate-fade-in">
            Sari en Seine
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-4 max-w-2xl mx-auto">
            L'élégance indienne rencontre Paris
          </p>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Location de tenues traditionnelles haut de gamme pour vos événements d'exception
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/tenues/femme">
                Découvrir les tenues
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8">
              <Link href="/contact">Prendre rendez-vous</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gold mb-4">
              Une expérience unique
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Location 100% présentielle de tenues indiennes d'exception, avec essayage personnalisé en showroom
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-background border-gold/20">
                <CardContent className="pt-6">
                  <feature.icon className="h-10 w-10 text-gold mb-4" />
                  <h3 className="text-xl font-serif font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gold mb-4">
              Nos collections
            </h2>
            <p className="text-lg text-muted-foreground">
              Explorez nos tenues pour chaque occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category.href} href={category.href}>
                <Card className="group overflow-hidden border-gold/20 hover:border-gold transition-all duration-300 h-full">
                  <div className="relative h-64">
                    {category.image ? (
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundImage: `url('${category.image}')` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/50 to-transparent" />
                      </div>
                    ) : (
                      <div className="placeholder-garment h-full">
                        <div className="text-center p-6">
                          <Sparkles className="h-12 w-12 text-gold/40 mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Bientôt disponible</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <CardContent className="relative p-6">
                    <h3 className="text-2xl font-serif font-semibold text-gold mb-2">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground">{category.description}</p>
                    <div className="mt-4 flex items-center text-gold group-hover:translate-x-1 transition-transform">
                      <span className="text-sm font-medium">Explorer</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container text-center">
          <Star className="h-12 w-12 text-gold mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Ils nous font confiance
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Découvrez les témoignages de nos clients et leur expérience Sari en Seine
          </p>
          <Button asChild size="lg" variant="outline">
            <Link href="/temoignages">
              Lire les avis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="section-padding">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gold mb-6">
            Prête à faire rêver vos invités ?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Prenez rendez-vous pour un essayage personnalisé en showroom
          </p>
          <Button asChild size="lg">
            <Link href="/contact">
              Demander un devis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}