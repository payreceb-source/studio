import { NewPromotionForm } from "@/components/promotions/NewPromotionForm";
import { mockCategories } from "@/lib/mock-data";

export default function NewPromotionPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Criar Nova Promoção</h1>
        <p className="text-muted-foreground">Preencha os detalhes abaixo para publicar uma nova oferta.</p>
      </header>
      <NewPromotionForm categories={mockCategories} />
    </div>
  );
}
