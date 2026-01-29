import { OptimizePromotionForm } from '@/components/promotions/OptimizePromotionForm';
import { mockCategories, mockCities } from '@/lib/mock-data';

export default function OptimizePage() {
  return (
    <div className="space-y-6">
       <header>
        <h1 className="text-3xl font-bold font-headline">Otimizar Promoção com IA</h1>
        <p className="text-muted-foreground">Preencha os dados da sua promoção e receba sugestões de melhoria da nossa IA.</p>
      </header>
      <OptimizePromotionForm categories={mockCategories} cities={mockCities} />
    </div>
  );
}
