import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { supabase } from "@/integrations/supabase/client";
import Link from "next/link";
import { 
  Shirt, 
  Sparkles, 
  MessageSquare, 
  Star, 
  Settings, 
  LogOut,
  Plus 
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push("/admin/login");
    } else {
      setUser(user);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Sparkles className="h-12 w-12 text-gold mx-auto mb-4 animate-pulse" />
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!user) return null;

  const modules = [
    {
      title: "Tenues",
      description: "Gérer le catalogue de tenues",
      icon: Shirt,
      href: "/admin/tenues",
      count: "0",
    },
    {
      title: "Services",
      description: "Gérer les services additionnels",
      icon: Sparkles,
      href: "/admin/services",
      count: "4",
    },
    {
      title: "Demandes de contact",
      description: "Consulter les demandes",
      icon: MessageSquare,
      href: "/admin/demandes",
      count: "0",
    },
    {
      title: "Témoignages",
      description: "Gérer les avis clients",
      icon: Star,
      href: "/admin/temoignages",
      count: "0",
    },
  ];

  return (
    <Layout>
      <SEO title="Tableau de Bord Admin — Sari en Seine" />

      <section className="section-padding">
        <div className="container max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-serif font-bold text-gold mb-2">
                Tableau de Bord
              </h1>
              <p className="text-muted-foreground">
                Bienvenue, {user.email}
              </p>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Déconnexion
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {modules.map((module) => (
              <Link key={module.href} href={module.href}>
                <Card className="border-gold/20 hover:border-gold transition-all h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <module.icon className="h-8 w-8 text-gold" />
                      <span className="text-2xl font-bold text-gold">
                        {module.count}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{module.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {module.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-gold/20">
              <CardHeader>
                <CardTitle>Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full justify-start">
                  <Link href="/admin/tenues/nouvelle">
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter une tenue
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link href="/admin/services">
                    <Settings className="mr-2 h-4 w-4" />
                    Gérer les services
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link href="/admin/demandes">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Voir les demandes
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-gold/20">
              <CardHeader>
                <CardTitle>Statistiques récentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Tenues dans le catalogue</span>
                    <span className="font-semibold text-gold">0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Demandes en attente</span>
                    <span className="font-semibold text-gold">0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Témoignages publiés</span>
                    <span className="font-semibold text-gold">0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}