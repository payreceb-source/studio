import type { User, Promotion, ShoppingList } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const mockUsers: User[] = [
  {
    id: 'user-revendedor-1',
    email: 'revendedor@example.com',
    role: 'revendedor',
    name: 'Mercado do Bairro',
    city: 'São Paulo',
  },
  {
    id: 'user-atacadista-1',
    email: 'atacadista@example.com',
    role: 'atacadista',
    name: 'Atacado Central',
    city: 'São Paulo',
  },
];

const atacadista = mockUsers.find(u => u.role === 'atacadista')!;
const productImages = PlaceHolderImages.filter(p => p.id.startsWith('product-'));

export const mockPromotions: Promotion[] = [
  {
    id: 'promo-1',
    atacadistaId: atacadista.id,
    atacadistaName: atacadista.name,
    title: 'Óleo de Soja 900ml - Caixa com 20',
    description: 'Oferta imperdível de óleo de soja da marca Sol. Preço especial para revendedores. Válido enquanto durarem os estoques.',
    productImage: productImages[0].imageUrl,
    imageHint: productImages[0].imageHint,
    price: 120.50,
    category: 'Mercearia',
    city: 'São Paulo',
    validity: new Date(new Date().setDate(new Date().getDate() + 10)),
  },
  {
    id: 'promo-2',
    atacadistaId: atacadista.id,
    atacadistaName: atacadista.name,
    title: 'Refrigerante Cola 2L - Pacote com 6',
    description: 'Pacote de refrigerante Cola, perfeito para lanchonetes e restaurantes. Leve mais por menos.',
    productImage: productImages[1].imageUrl,
    imageHint: productImages[1].imageHint,
    price: 45.00,
    category: 'Bebidas',
    city: 'São Paulo',
    validity: new Date(new Date().setDate(new Date().getDate() + 5)),
  },
  {
    id: 'promo-3',
    atacadistaId: atacadista.id,
    atacadistaName: atacadista.name,
    title: 'Salgadinho de Milho 150g - Caixa com 10',
    description: 'Salgadinhos de milho crocantes, sabor queijo. Ideal para venda em cantinas e pequenos comércios.',
    productImage: productImages[2].imageUrl,
    imageHint: productImages[2].imageHint,
    price: 35.90,
    category: 'Salgadinhos',
    city: 'Rio de Janeiro',
    validity: new Date(new Date().setDate(new Date().getDate() + 30)),
  },
    {
    id: 'promo-4',
    atacadistaId: atacadista.id,
    atacadistaName: atacadista.name,
    title: 'Água Sanitária 5L - Pacote com 4',
    description: 'Desinfecção garantida com nossa água sanitária de alta qualidade. Essencial para limpeza de ambientes.',
    productImage: productImages[3].imageUrl,
    imageHint: productImages[3].imageHint,
    price: 28.00,
    category: 'Limpeza',
    city: 'São Paulo',
    validity: new Date(new Date().setDate(new Date().getDate() + 20)),
  },
  {
    id: 'promo-5',
    atacadistaId: atacadista.id,
    atacadistaName: atacadista.name,
    title: 'Leite Longa Vida 1L - Caixa com 12',
    description: 'Leite UHT integral, de ótima qualidade e validade longa. Perfeito para padarias e cafeterias.',
    productImage: productImages[4].imageUrl,
    imageHint: productImages[4].imageHint,
    price: 48.00,
    category: 'Laticínios',
    city: 'Belo Horizonte',
    validity: new Date(new Date().setDate(new Date().getDate() + 15)),
  },
];

export const mockShoppingLists: ShoppingList[] = [
    {
        id: 'list-1',
        revendedorId: 'user-revendedor-1',
        name: 'Compras da Semana',
        createdAt: new Date(),
        items: [
            { promotion: mockPromotions[0], quantity: 2 },
            { promotion: mockPromotions[1], quantity: 5 },
        ]
    },
    {
        id: 'list-2',
        revendedorId: 'user-revendedor-1',
        name: 'Reposição Estoque Fim de Mês',
        createdAt: new Date(new Date().setDate(new Date().getDate() - 10)),
        items: [
            { promotion: mockPromotions[2], quantity: 3 },
            { promotion: mockPromotions[4], quantity: 1 },
        ]
    }
];

export const mockCategories: string[] = ['Mercearia', 'Bebidas', 'Salgadinhos', 'Limpeza', 'Laticínios', 'Higiene'];
export const mockCities: string[] = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Salvador'];
