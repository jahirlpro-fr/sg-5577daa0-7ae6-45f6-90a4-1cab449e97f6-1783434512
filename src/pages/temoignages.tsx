import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Star, Quote, ArrowRight } from "lucide-react";

export default function TemoignagesPage() {
  return (
    <Layout>
      <SEO
        title="Témoignages Clients — Avis Sari en Seine"
        description="Découvrez les témoignages de nos clients satisfaits et leur expérience avec Sari en Seine."
      />

      <section className="section-padding">
        <div className="container max-w-5xl">
          <div className="text-center mb-16">
            <Star className="h-12 w-12 text-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-6">
              Ils nous font confiance
            </h1>
            <p className="text-xl text-muted-foreground">
              Découvrez les témoignages de nos clients
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 mb-12">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="border-gold/20">
                <CardContent className="pt-8">
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-gold mr-3" />
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-5 w-5 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                  <p className="text-foreground/90 mb-6 text-lg italic">
                    "Les témoignages de nos clients seront affichés ici après leurs événements. Chaque avis reflètera leur expérience unique avec Sari en Seine."
                  </p>
                  <div>
                    <p className="font-semibold">Client {item}</p>
                    <p className="text-sm text-muted-foreground">À venir</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-card border border-gold/20 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-serif font-bold text-gold mb-4">
              Vous avez loué chez nous ?
            </h2>
            <p className="text-muted-foreground mb-6">
              Partagez votre expérience et aidez d'autres personnes à faire leur choix
            </p>
            <Button asChild size="lg">
              <Link href="/contact?sujet=Autre">
                Laisser un avis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}