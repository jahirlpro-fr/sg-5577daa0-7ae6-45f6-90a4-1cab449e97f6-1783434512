import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Sparkles, Calendar, MapPin, Shirt, Camera, Crown, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Shirt,
    title: "Location de Tenues",
    description: "Location de tenues indiennes traditionnelles haut de gamme pour tous vos événements : mariages, fêtes, cérémonies.",
    price: "À partir de 150€",
    features: [
      "Essayage en showroom sur RDV",
      "Conseil personnalisé",
      "Remise et retour en main propre",
      "Tenues entretenues après chaque location",
    ],
  },
  {
    icon: Crown,
    title: "Location de Bijoux",
    description: "Complétez votre tenue avec nos parures traditionnelles : colliers, bracelets, boucles d'oreilles.",
    price: "À partir de 50€",
    features: [
      "Parures authentiques",
      "Coordination avec votre tenue",
      "Nettoyage après chaque location",
      "Disponible en complément d'une tenue",
    ],
  },
  {
    icon: Camera,
    title: "Shooting Photo",
    description: "Service de photographe professionnel pour immortaliser vos plus beaux moments dans vos tenues traditionnelles.",
    price: "Sur devis",
    features: [
      "Photographe professionnel",
      "Shooting en studio ou extérieur",
      "Retouche des photos incluse",
      "Livraison format numérique",
    ],
  },
  {
    icon: Sparkles,
    title: "Maquillage & Coiffure",
    description: "Prestations beauté professionnelles pour parfaire votre look traditionnel.",
    price: "Sur devis",
    features: [
      "Maquilleur/coiffeur professionnel",
      "Maquillage traditionnel indien",
      "Coiffure adaptée à votre tenue",
      "À domicile ou en salon",
    ],
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      <SEO
        title="Nos Services — Location & Prestations | Sari en Seine"
        description="Découvrez nos services : location de tenues et bijoux, shooting photo, maquillage et coiffure pour vos événements."
      />

      <section className="section-padding">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-6">
              Nos Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Une gamme complète de prestations pour sublimer vos événements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="border-gold/20 hover:border-gold transition-all">
                <CardContent className="pt-8">
                  <service.icon className="h-12 w-12 text-gold mb-4" />
                  <h2 className="text-2xl font-serif font-bold mb-3">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <div className="text-gold font-semibold mb-6">
                    {service.price}
                  </div>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-gold mr-2">•</span>
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/contact?service=${service.title}`}>
                      Demander un devis
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-gold/20">
              <CardContent className="pt-6 text-center">
                <Calendar className="h-10 w-10 text-gold mx-auto mb-4" />
                <h3 className="text-xl font-serif font-semibold mb-3">
                  Réservation
                </h3>
                <p className="text-muted-foreground mb-4">
                  Prenez rendez-vous pour un essayage en showroom et bénéficiez de conseils personnalisés.
                </p>
                <Button asChild>
                  <Link href="/contact">Prendre rendez-vous</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-gold/20">
              <CardContent className="pt-6 text-center">
                <MapPin className="h-10 w-10 text-gold mx-auto mb-4" />
                <h3 className="text-xl font-serif font-semibold mb-3">
                  Localisation
                </h3>
                <p className="text-muted-foreground mb-4">
                  Nous intervenons en Île-de-France et Grand Est pour la remise et le retour des tenues.
                </p>
                <Button asChild variant="outline">
                  <Link href="/contact">Nous contacter</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}