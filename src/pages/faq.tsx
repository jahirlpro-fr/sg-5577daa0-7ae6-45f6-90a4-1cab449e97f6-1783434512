import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "Comment fonctionne la location ?",
    answer: "La location se déroule en 3 étapes : 1) Prise de rendez-vous pour essayage en showroom, 2) Remise de la tenue en main propre avant votre événement, 3) Retour de la tenue en main propre après l'événement. Aucun envoi postal, tout est présentiel pour garantir la qualité du service.",
  },
  {
    question: "Quelle est la durée de location ?",
    answer: "La durée standard de location est de 3 à 5 jours, incluant le jour de votre événement. Des durées personnalisées peuvent être négociées selon vos besoins spécifiques.",
  },
  {
    question: "Proposez-vous des essayages ?",
    answer: "Oui, absolument ! Nous proposons des essayages personnalisés en showroom sur rendez-vous. C'est l'occasion de découvrir nos tenues, d'être conseillé sur les associations et de trouver la tenue parfaite pour votre événement.",
  },
  {
    question: "Dans quelles régions livrez-vous ?",
    answer: "Nous intervenons principalement en Île-de-France et dans le Grand Est. La remise et le retour des tenues se font en main propre à votre domicile ou au lieu de votre choix.",
  },
  {
    question: "Les bijoux sont-ils inclus dans la location ?",
    answer: "Les bijoux sont proposés en option complémentaire à partir de 50€. Ils sont sélectionnés pour s'harmoniser parfaitement avec votre tenue.",
  },
  {
    question: "Proposez-vous des services de maquillage et coiffure ?",
    answer: "Oui, nous proposons des prestations beauté avec des professionnels qualifiés. Maquillage traditionnel indien et coiffure adaptée à votre tenue sont disponibles sur devis.",
  },
  {
    question: "Que se passe-t-il en cas de tache ou de dommage ?",
    answer: "Un nettoyage professionnel est inclus dans chaque location. En cas de dommage important, une caution peut être retenue. Nous vous conseillons de nous signaler tout incident dès que possible.",
  },
  {
    question: "Puis-je annuler ma réservation ?",
    answer: "Les conditions d'annulation varient selon le délai. Consultez nos CGV pour plus de détails ou contactez-nous directement pour discuter de votre situation.",
  },
  {
    question: "Comment réserver une tenue ?",
    answer: "Prenez rendez-vous via notre formulaire de contact pour un essayage. Après avoir choisi votre tenue, nous finaliserons la réservation avec un acompte de 30%.",
  },
  {
    question: "Proposez-vous des tenues pour hommes et enfants ?",
    answer: "Oui, nous proposons des Sherwani et Kurta pour homme. La collection enfant est en cours de développement et sera bientôt disponible.",
  },
];

export default function FAQPage() {
  return (
    <Layout>
      <SEO
        title="FAQ — Questions Fréquentes | Sari en Seine"
        description="Réponses aux questions fréquentes sur la location de tenues indiennes chez Sari en Seine."
      />

      <section className="section-padding">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <HelpCircle className="h-12 w-12 text-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-6">
              Questions Fréquentes
            </h1>
            <p className="text-xl text-muted-foreground">
              Tout ce que vous devez savoir sur nos services
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4 mb-12">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-gold/20 rounded-lg px-6 bg-card"
              >
                <AccordionTrigger className="text-left text-lg font-serif hover:text-gold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="bg-card border border-gold/20 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-serif font-bold text-gold mb-4">
              Vous ne trouvez pas votre réponse ?
            </h2>
            <p className="text-muted-foreground mb-6">
              Notre équipe est à votre disposition pour répondre à toutes vos questions
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Nous contacter
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}