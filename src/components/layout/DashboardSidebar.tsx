"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { UserRole } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  ShoppingBasket,
  Tag,
  LayoutGrid,
  List,
  Sparkles,
  User as UserIcon,
  LogOut,
  PlusCircle,
} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
};

const revendedorNav: NavItem[] = [
  { href: "/dashboard/revendedor", label: "Promoções", icon: LayoutGrid },
  { href: "/dashboard/revendedor/shopping-list", label: "Minhas Listas", icon: List },
];

const atacadistaNav: NavItem[] = [
  { href: "/dashboard/atacadista", label: "Minhas Promoções", icon: Tag },
  { href: "/dashboard/atacadista/new-promotion", label: "Nova Promoção", icon: PlusCircle },
  { href: "/dashboard/atacadista/optimize", label: "Otimizar com IA", icon: Sparkles },
];

const commonNav: NavItem[] = [
    // { href: "/dashboard/account", label: "Minha Conta", icon: UserIcon },
];

export function DashboardSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const navItems = role === "atacadista" ? atacadistaNav : revendedorNav;

  const user = {
    name: role === 'atacadista' ? 'Atacado Central' : 'Mercado do Bairro',
    email: role === 'atacadista' ? 'atacadista@example.com' : 'revendedor@example.com',
    avatar: `https://avatar.vercel.sh/${role}.png`,
  }

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <ShoppingBasket className="h-7 w-7 text-primary" />
            <span className="font-headline text-xl font-semibold">PromoAtacado</span>
            <div className="flex-grow" />
            <SidebarTrigger className="md:hidden" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarMenu className="mt-auto">
             {commonNav.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
         <div className="flex items-center gap-3">
            <Avatar>
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
                <p className="font-semibold truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
            <Link href="/" className="ml-auto" legacyBehavior>
                <Button variant="ghost" size="icon" aria-label="Sair">
                    <LogOut className="h-5 w-5"/>
                </Button>
            </Link>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}
