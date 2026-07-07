import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";

const subCategories = ["Toutes", "Sherwani", "Kurta"];
const colors = ["Toutes", "Ivoire", "Doré", "Bordeaux", "Bleu marine", "Noir"];

export default function TenuesHommePage() {
  const [selectedSubCategory, setSelectedSubCategory] = useState("Toutes");
  const [selectedColor, setSelectedColor] = useState("Toutes");

  return (
    <Layout>
      <SEO
        title="Tenues Homme — Location Sherwani, Kurta | Sari en Seine"
        description="Location de tenues indiennes pour homme : Sherwani, Kurta traditionnels. Essayage personnalisé en showroom."
        image="/generated/hero-homme.png"
      />

      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/generated/hero-homme.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black/70 via-deep-black/50 to-deep-black" />
        </div>
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gold mb-4">
            Tenues Homme
          </h1>
          <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto">
            Sherwani et Kurta — L'élégance masculine indienne réinventée
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="mb-8 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gold mb-3">Catégorie</h3>
              <div className="flex flex-wrap gap-2">
                {subCategories.map((cat) => (
                  <Button
                    key={cat}
                    variant={selectedSubCategory === cat ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedSubCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gold mb-3">Couleur</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                  <Button
                    key={color}
                    variant={selectedColor === color ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <Card key={item} className="group overflow-hidden border-gold/20 hover:border-gold transition-all">
                <div className="relative h-80">
                  <div className="placeholder-garment h-full">
                    <div className="text-center p-6">
                      <Sparkles className="h-16 w-16 text-gold/40 mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        Collection à venir
                      </p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      Sherwani
                    </Badge>
                    <span className="text-sm font-medium text-gold">
                      À partir de 150€
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold mb-2">
                    Tenue {item}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Description à venir via l'espace admin
                  </p>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href={`/tenues/homme/${item}`}>
                      Découvrir
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              Besoin de conseils pour votre tenue ?
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Prendre rendez-vous
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}