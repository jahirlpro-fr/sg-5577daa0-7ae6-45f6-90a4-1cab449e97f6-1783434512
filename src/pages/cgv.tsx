import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { FileText } from "lucide-react";

export default function CGVPage() {
  return (
    <Layout>
      <SEO
        title="Conditions Générales de Vente — Sari en Seine"
        description="Consultez les conditions générales de vente de Sari en Seine pour la location de tenues indiennes."
      />

      <section className="section-padding">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <FileText className="h-12 w-12 text-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
              Conditions Générales de Vente
            </h1>
            <p className="text-muted-foreground">
              Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")}
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                1. Objet
              </h2>
              <p className="text-foreground/90">
                Les présentes conditions générales de vente régissent les relations contractuelles entre Sari en Seine et ses clients dans le cadre de la location de tenues traditionnelles indiennes et de services associés.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                2. Réservation
              </h2>
              <p className="text-foreground/90 mb-4">
                La réservation d'une tenue s'effectue après un essayage en showroom sur rendez-vous. Une fois la tenue choisie, le client devra verser un acompte de 30% du montant total pour confirmer la réservation.
              </p>
              <p className="text-foreground/90">
                Le solde sera réglé lors de la remise de la tenue en main propre.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                3. Durée de location
              </h2>
              <p className="text-foreground/90">
                La durée standard de location est de 3 à 5 jours, incluant le jour de l'événement. Toute prolongation devra être demandée au préalable et fera l'objet d'un supplément tarifaire.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                4. Remise et retour
              </h2>
              <p className="text-foreground/90 mb-4">
                La remise et le retour des tenues s'effectuent exclusivement en main propre. Aucun envoi postal n'est proposé.
              </p>
              <p className="text-foreground/90">
                Le retour doit être effectué dans le délai convenu. Tout retard non justifié donnera lieu à des frais supplémentaires de 50€ par jour de retard.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                5. État des tenues
              </h2>
              <p className="text-foreground/90 mb-4">
                Les tenues sont remises en parfait état, propres et repassées. Un nettoyage professionnel est inclus dans le prix de location.
              </p>
              <p className="text-foreground/90">
                En cas de dommage important (déchirure, tache indélébile, etc.), le client sera tenu responsable et devra s'acquitter des frais de réparation ou de remplacement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                6. Caution
              </h2>
              <p className="text-foreground/90">
                Une caution peut être demandée lors de la remise de la tenue. Le montant de la caution varie selon la valeur de la tenue louée. Elle sera restituée intégralement si la tenue est retournée en bon état.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                7. Annulation
              </h2>
              <p className="text-foreground/90">
                Toute annulation devra être notifiée par écrit. Les conditions d'annulation sont les suivantes :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground/90">
                <li>Plus de 30 jours avant l'événement : remboursement intégral de l'acompte</li>
                <li>Entre 15 et 30 jours avant l'événement : 50% de l'acompte remboursé</li>
                <li>Moins de 15 jours avant l'événement : aucun remboursement</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                8. Responsabilité
              </h2>
              <p className="text-foreground/90">
                Sari en Seine décline toute responsabilité en cas de retard ou d'impossibilité de livraison due à des circonstances indépendantes de sa volonté (grèves, intempéries, etc.).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                9. Protection des données
              </h2>
              <p className="text-foreground/90">
                Les données personnelles collectées sont utilisées uniquement dans le cadre de la gestion de votre location et ne seront jamais communiquées à des tiers. Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                10. Litiges
              </h2>
              <p className="text-foreground/90">
                En cas de litige, une solution amiable sera recherchée avant toute action judiciaire. À défaut, les tribunaux français seront seuls compétents.
              </p>
            </section>
          </div>
        </div>
      </section>
    </Layout>
  );
}