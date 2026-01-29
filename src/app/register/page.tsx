import { ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <ShoppingBasket className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold font-headline text-foreground">PromoAtacado</h1>
          </Link>
          <p className="text-muted-foreground mt-2">Crie sua conta e comece a economizar ou vender mais.</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}
