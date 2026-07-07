import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Mail, Calendar, Send } from "lucide-react";
import { useState, FormEvent } from "react";
import { useRouter } from "next/router";
import { supabase } from "@/integrations/supabase/client";

export default function ContactPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const { tenue, service, sujet } = router.query;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      nom: formData.get("nom") as string,
      email: formData.get("email") as string,
      telephone: formData.get("telephone") as string,
      ville: formData.get("ville") as string,
      date_evenement_souhaitee: formData.get("date_evenement") as string,
      sujet: formData.get("sujet") as string,
      tenue_ou_service_reference: formData.get("reference") as string || null,
      message: formData.get("message") as string,
      statut_lu: false,
    };

    try {
      const { error } = await supabase
        .from("demandes_contact")
        .insert([data]);

      if (error) throw error;

      setSubmitMessage("Votre demande a été envoyée avec succès. Nous vous recontacterons dans les plus brefs délais.");
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error("Erreur:", error);
      setSubmitMessage("Une erreur est survenue. Veuillez réessayer ou nous contacter directement par email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="Contact & Devis — Sari en Seine"
        description="Prenez rendez-vous pour un essayage ou demandez un devis pour la location de tenues indiennes."
      />

      <section className="section-padding">
        <div className="container max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
              Nous contacter
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vous avez un événement à venir ? Prenez rendez-vous pour découvrir nos tenues en showroom.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <Card className="border-gold/20">
              <CardContent className="pt-6 text-center">
                <MapPin className="h-8 w-8 text-gold mx-auto mb-3" />
                <h3 className="font-serif font-semibold mb-2">Localisation</h3>
                <p className="text-sm text-muted-foreground">
                  Île-de-France & Grand Est
                </p>
              </CardContent>
            </Card>

            <Card className="border-gold/20">
              <CardContent className="pt-6 text-center">
                <Mail className="h-8 w-8 text-gold mx-auto mb-3" />
                <h3 className="font-serif font-semibold mb-2">Email</h3>
                <a
                  href="mailto:contact@sarienseine.fr"
                  className="text-sm text-gold hover:underline"
                >
                  contact@sarienseine.fr
                </a>
              </CardContent>
            </Card>

            <Card className="border-gold/20">
              <CardContent className="pt-6 text-center">
                <Calendar className="h-8 w-8 text-gold mx-auto mb-3" />
                <h3 className="font-serif font-semibold mb-2">Essayage</h3>
                <p className="text-sm text-muted-foreground">
                  Sur rendez-vous uniquement
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-gold/20">
            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom complet *</Label>
                    <Input
                      id="nom"
                      name="nom"
                      required
                      placeholder="Votre nom"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="votre@email.fr"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone *</Label>
                    <Input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      required
                      placeholder="06 12 34 56 78"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ville">Ville *</Label>
                    <Input
                      id="ville"
                      name="ville"
                      required
                      placeholder="Paris"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date_evenement">Date de l'événement</Label>
                    <Input
                      id="date_evenement"
                      name="date_evenement"
                      type="date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sujet">Sujet *</Label>
                    <Select
                      name="sujet"
                      defaultValue={sujet as string || undefined}
                      required
                    >
                      <SelectTrigger id="sujet">
                        <SelectValue placeholder="Choisir un sujet" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Demande de devis">
                          Demande de devis
                        </SelectItem>
                        <SelectItem value="Demande d'essayage">
                          Demande d'essayage
                        </SelectItem>
                        <SelectItem value="Demande de service additionnel">
                          Demande de service additionnel
                        </SelectItem>
                        <SelectItem value="Autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {(tenue || service) && (
                  <div className="space-y-2">
                    <Label htmlFor="reference">Tenue/Service d'intérêt</Label>
                    <Input
                      id="reference"
                      name="reference"
                      defaultValue={(tenue || service) as string}
                      placeholder="Nom de la tenue ou du service"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Décrivez-nous votre projet, vos besoins, vos préférences..."
                  />
                </div>

                {submitMessage && (
                  <div className={`p-4 rounded-lg ${submitMessage.includes("succès") ? "bg-gold/10 text-gold" : "bg-destructive/10 text-destructive"}`}>
                    {submitMessage}
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}