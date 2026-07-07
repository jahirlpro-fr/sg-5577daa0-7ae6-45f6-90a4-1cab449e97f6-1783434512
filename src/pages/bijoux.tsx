import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function BijouxPage() {
  return (
    <Layout>
      <SEO
        title="Bijoux Traditionnels — Location parures indiennes | Sari en Seine"
        description="Location de bijoux et parures traditionnelles indiennes pour compléter votre tenue. Colliers, bracelets, boucles d'oreilles."
      />

      <section className="relative h-[50vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-card to-background">
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gold mb-4">
            Bijoux Traditionnels
          </h1>
          <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto">
            Parures d'exception pour sublimer votre tenue
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} className="group overflow-hidden border-gold/20 hover:border-gold transition-all">
                <div className="relative h-64">
                  <div className="placeholder-garment h-full">
                    <div className="text-center p-6">
                      <Sparkles className="h-12 w-12 text-gold/40 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Collection à venir
                      </p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-lg font-serif font-semibold mb-2">
                    Parure {item}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Collier, boucles d'oreilles, bracelet
                  </p>
                  <span className="text-sm font-medium text-gold">
                    À partir de 50€
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              Les bijoux sont disponibles en complément de la location d'une tenue
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Demander des informations
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}