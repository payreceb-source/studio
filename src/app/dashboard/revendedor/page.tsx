import { PromotionList } from '@/components/promotions/PromotionList';
import { mockCategories, mockCities, mockPromotions } from '@/lib/mock-data';

export default function RevendedorDashboard() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Promoções</h1>
        <p className="text-muted-foreground">Encontre as melhores ofertas para o seu negócio.</p>
      </header>
      <PromotionList promotions={mockPromotions} categories={mockCategories} cities={mockCities} />
    </div>
  );
}
