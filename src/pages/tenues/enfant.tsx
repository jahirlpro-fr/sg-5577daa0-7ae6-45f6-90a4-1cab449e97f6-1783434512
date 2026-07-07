import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function TenuesEnfantPage() {
  return (
    <Layout>
      <SEO
        title="Tenues Enfant — Bientôt disponible | Sari en Seine"
        description="Collection de tenues indiennes pour enfants. Bientôt disponible pour vos événements familiaux."
      />

      <section className="section-padding min-h-[70vh] flex items-center">
        <div className="container text-center">
          <Sparkles className="h-16 w-16 text-gold/60 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-6">
            Tenues Enfant
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Notre collection pour les plus jeunes arrive bientôt. Des tenues traditionnelles adaptées pour sublimer vos enfants lors de vos événements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">
                Me notifier de la disponibilité
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/tenues/femme">
                Découvrir les tenues adultes
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}