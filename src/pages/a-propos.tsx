import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Sparkles, Award, Users } from "lucide-react";

export default function AProposPage() {
  return (
    <Layout>
      <SEO
        title="À Propos — Notre Histoire | Sari en Seine"
        description="Découvrez l'histoire de Sari en Seine, votre spécialiste de la location de tenues indiennes haut de gamme en Île-de-France."
      />

      <section className="section-padding">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-6">
              Notre Histoire
            </h1>
            <p className="text-xl text-muted-foreground">
              Quand l'élégance indienne rencontre le raffinement parisien
            </p>
          </div>

          <div className="prose prose-invert max-w-none mb-16">
            <p className="text-lg text-foreground/90 mb-6">
              Sari en Seine est né d'une passion pour la richesse culturelle des tenues traditionnelles indiennes et du désir de les rendre accessibles aux personnes souhaitant célébrer leurs événements avec élégance et authenticité.
            </p>
            <p className="text-lg text-foreground/90 mb-6">
              Notre mission est simple : offrir une expérience de location haut de gamme, personnalisée et 100% présentielle. Chaque tenue de notre collection est soigneusement sélectionnée pour sa qualité exceptionnelle, ses finitions raffinées et son authenticité.
            </p>
            <p className="text-lg text-foreground/90">
              Basés en Île-de-France, nous proposons un service d'essayage en showroom sur rendez-vous, où chaque client bénéficie de conseils personnalisés pour trouver la tenue parfaite pour son événement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="border-gold/20">
              <CardContent className="pt-6">
                <Heart className="h-10 w-10 text-gold mb-4" />
                <h3 className="text-xl font-serif font-semibold mb-3">
                  Passion
                </h3>
                <p className="text-muted-foreground">
                  Une collection exclusive de tenues traditionnelles sélectionnées avec soin pour leur authenticité et leur qualité exceptionnelle.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gold/20">
              <CardContent className="pt-6">
                <Sparkles className="h-10 w-10 text-gold mb-4" />
                <h3 className="text-xl font-serif font-semibold mb-3">
                  Excellence
                </h3>
                <p className="text-muted-foreground">
                  Un service haut de gamme avec essayage personnalisé en showroom et accompagnement sur mesure pour chaque événement.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gold/20">
              <CardContent className="pt-6">
                <Award className="h-10 w-10 text-gold mb-4" />
                <h3 className="text-xl font-serif font-semibold mb-3">
                  Qualité
                </h3>
                <p className="text-muted-foreground">
                  Des tenues d'exception aux finitions irréprochables, entretenues avec le plus grand soin après chaque location.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gold/20">
              <CardContent className="pt-6">
                <Users className="h-10 w-10 text-gold mb-4" />
                <h3 className="text-xl font-serif font-semibold mb-3">
                  Proximité
                </h3>
                <p className="text-muted-foreground">
                  Un service 100% présentiel avec remise et retour en main propre, pour une expérience client privilégiée.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-card border border-gold/20 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-serif font-bold text-gold mb-4">
              Notre Engagement
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Faire de chaque location une expérience mémorable, où tradition et élégance se conjuguent pour sublimer vos plus beaux moments.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}