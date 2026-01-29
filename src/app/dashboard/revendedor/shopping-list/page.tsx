import { ShoppingListView } from '@/components/shopping-list/ShoppingListView';
import { mockShoppingLists } from '@/lib/mock-data';

export default function ShoppingListPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Minhas Listas de Compras</h1>
        <p className="text-muted-foreground">Organize suas compras e otimize seu tempo.</p>
      </header>
      <ShoppingListView shoppingLists={mockShoppingLists} />
    </div>
  );
}
