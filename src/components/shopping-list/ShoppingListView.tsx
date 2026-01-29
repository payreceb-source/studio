"use client";

import Image from 'next/image';
import type { ShoppingList } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Input } from '../ui/input';

type ShoppingListViewProps = {
  shoppingLists: ShoppingList[];
};

export function ShoppingListView({ shoppingLists }: ShoppingListViewProps) {
  
  const calculateTotal = (list: ShoppingList) => {
    return list.items.reduce((total, item) => total + item.promotion.price * item.quantity, 0);
  };

  return (
    <div>
        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Criar Nova Lista</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex gap-2">
                    <Input placeholder="Nome da nova lista..." />
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Criar
                    </Button>
                </div>
            </CardContent>
        </Card>

      <Accordion type="single" collapsible defaultValue={shoppingLists[0]?.id} className="w-full">
        {shoppingLists.map((list) => (
          <AccordionItem key={list.id} value={list.id}>
            <AccordionTrigger className="text-lg font-headline hover:no-underline">
              <div className="flex justify-between w-full pr-4">
                <span>{list.name}</span>
                <span className="text-muted-foreground font-body font-normal text-sm">{list.items.length} itens</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {list.items.map(({ promotion, quantity }) => (
                      <div key={promotion.id} className="flex items-center gap-4">
                        <Image src={promotion.productImage} alt={promotion.title} width={64} height={48} className="rounded-md object-cover" data-ai-hint={promotion.imageHint} />
                        <div className="flex-grow">
                          <p className="font-semibold">{promotion.title}</p>
                          <p className="text-sm text-muted-foreground">Qtd: {quantity} x R$ {promotion.price.toFixed(2).replace('.', ',')}</p>
                        </div>
                        <p className="font-semibold text-lg">R$ {(promotion.price * quantity).toFixed(2).replace('.', ',')}</p>
                        <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex-col items-end gap-2 bg-secondary/30 p-4">
                    <Separator className="mb-2"/>
                    <div className="flex justify-between w-full text-lg">
                        <span className="font-semibold font-headline">Total:</span>
                        <span className="font-bold font-headline text-primary">R$ {calculateTotal(list).toFixed(2).replace('.', ',')}</span>
                    </div>
                </CardFooter>
              </Card>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
