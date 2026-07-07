"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const categories = [
  { label: "Femme", href: "/tenues/femme" },
  { label: "Homme", href: "/tenues/homme" },
  { label: "Enfant", href: "/tenues/enfant" },
  { label: "Bijoux", href: "/bijoux" },
  { label: "Combos", href: "/combos" },
];

const menuItems = [
  { label: "Services", href: "/services" },
  { label: "Comment ça marche", href: "/comment-ca-marche" },
  { label: "Notre histoire", href: "/notre-histoire" },
  { label: "Témoignages", href: "/temoignages" },
  { label: "Galerie", href: "/galerie" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gold/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-serif font-semibold text-gold">
            Sari en Seine
          </span>
        </Link>

        <div className="hidden lg:flex items-center space-x-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-foreground hover:text-gold">
                  Tenues
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-48 gap-1 p-2">
                    {categories.map((cat) => (
                      <li key={cat.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={cat.href}
                            className="block select-none rounded-sm p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            {cat.label}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}

          <Button asChild variant="default" size="sm" className="ml-4">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <div className="flex flex-col space-y-4 mt-8">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gold">Tenues</p>
                {categories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 pl-4 text-sm transition-colors hover:text-gold"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>

              <div className="border-t border-gold/20 pt-4 space-y-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <Button asChild className="mt-4">
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Contact
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}