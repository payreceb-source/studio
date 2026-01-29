import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Store, ShoppingBasket, BarChart, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-bg');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ShoppingBasket className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-foreground">PromoAtacado</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Entrar</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Cadastre-se</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32 bg-card">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative text-center text-primary-foreground">
            <h2 className="text-4xl md:text-6xl font-bold font-headline mb-4 drop-shadow-lg">
              Conectando Atacadistas e Revendedores
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
              A plataforma ideal para encontrar as melhores promoções de atacado e impulsionar o seu negócio.
            </p>
            <Button size="lg" asChild>
              <Link href="/register">Comece Agora Gratuitamente</Link>
            </Button>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold font-headline">Para Todos os Tipos de Comerciantes</h3>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Seja você um mercadinho, lanchonete, ambulante ou microempreendedor, o PromoAtacado é para você.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Truck className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline pt-4">Atacadistas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Publique suas promoções, alcance milhares de revendedores e venda mais. Gerencie seu catálogo de forma simples e eficaz.</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Store className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline pt-4">Revendedores</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Encontre as melhores ofertas perto de você, crie listas de compras e economize tempo e dinheiro para o seu negócio.</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline pt-4">Promoções Otimizadas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Use nossa IA para analisar a performance de suas promoções e receba sugestões para otimizar suas vendas e alcançar o público certo.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PromoAtacado. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
