import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { mockPromotions } from '@/lib/mock-data';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function AtacadistaDashboard() {
  const myPromotions = mockPromotions; // In a real app, this would be filtered by user ID

  const getStatus = (validity: Date) => {
    if (new Date() > validity) {
      return <Badge variant="destructive">Expirada</Badge>;
    }
    const daysLeft = Math.round((validity.getTime() - new Date().getTime()) / (1000 * 3600 * 24));
    if (daysLeft < 7) {
      return <Badge variant="secondary" className="bg-accent/80 text-accent-foreground">Expira em breve</Badge>;
    }
    return <Badge variant="secondary" className="bg-green-500/20 text-green-700">Ativa</Badge>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <header>
          <h1 className="text-3xl font-bold font-headline">Minhas Promoções</h1>
          <p className="text-muted-foreground">Gerencie suas publicações e veja a performance.</p>
        </header>
        <Button asChild>
          <Link href="/dashboard/atacadista/new-promotion">
            <PlusCircle className="mr-2 h-4 w-4" />
            Criar Nova Promoção
          </Link>
        </Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Validade</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myPromotions.map((promo) => (
              <TableRow key={promo.id}>
                <TableCell className="font-medium">{promo.title}</TableCell>
                <TableCell>R$ {promo.price.toFixed(2).replace('.', ',')}</TableCell>
                <TableCell>{format(promo.validity, 'dd/MM/yyyy', { locale: ptBR })}</TableCell>
                <TableCell>{getStatus(promo.validity)}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Editar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
