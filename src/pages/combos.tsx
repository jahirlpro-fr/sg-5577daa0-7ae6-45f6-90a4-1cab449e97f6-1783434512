import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Sparkles, Heart } from "lucide-react";

export default function CombosPage() {
  return (
    <Layout>
      <SEO
        title="Combos Assortis — Tenues coordonnées couple | Sari en Seine"
        description="Offres duo de tenues assorties pour couples. Coordination parfaite pour vos événements."
      />

      <section className="section-padding min-h-[70vh] flex items-center">
        <div className="container text-center">
          <Heart className="h-16 w-16 text-gold/60 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-6">
            Combos Assortis
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Des tenues coordonnées spécialement pensées pour les couples. Une harmonie parfaite entre tradition et élégance pour marquer vos plus beaux moments.
          </p>
          <div className="bg-card border border-gold/20 p-8 rounded-lg max-w-xl mx-auto mb-8">
            <Sparkles className="h-10 w-10 text-gold/60 mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold mb-3">
              Offres duo bientôt disponibles
            </h3>
            <p className="text-muted-foreground mb-4">
              Nous préparons actuellement une sélection exclusive de tenues assorties homme-femme. Contactez-nous pour discuter de vos besoins.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">
                Me tenir informé
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/tenues/femme">
                Découvrir les collections
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}