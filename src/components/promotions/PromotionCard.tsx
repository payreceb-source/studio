import Image from 'next/image';
import { Promotion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, ShoppingCart } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from '@/hooks/use-toast';

type PromotionCardProps = {
  promotion: Promotion;
};

export function PromotionCard({ promotion }: PromotionCardProps) {
    const { toast } = useToast()

    const handleAddToList = (listName: string) => {
        toast({
          title: "Produto Adicionado!",
          description: `${promotion.title} foi adicionado à lista '${listName}'.`,
        })
    }
  return (
    <Card className="flex flex-col overflow-hidden h-full">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3]">
          <Image
            src={promotion.productImage}
            alt={promotion.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={promotion.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg leading-tight mb-1">{promotion.title}</CardTitle>
        <CardDescription className="text-xs text-muted-foreground">{promotion.atacadistaName}</CardDescription>
        <p className="font-bold font-headline text-2xl text-primary mt-2">
          R$ {promotion.price.toFixed(2).replace('.', ',')}
        </p>
      </CardContent>
      <CardFooter className="p-4 bg-secondary/30">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button className="w-full">
                <Plus className="mr-2 h-4 w-4" /> Adicionar à Lista
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleAddToList('Compras da Semana')}>Compras da Semana</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleAddToList('Reposição Estoque')}>Reposição Estoque</DropdownMenuItem>
                <DropdownMenuItem>
                    <Plus className="mr-2 h-4 w-4" /> Criar nova lista
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}
