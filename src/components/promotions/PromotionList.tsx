"use client";

import { useState, useMemo } from 'react';
import { Promotion } from '@/lib/types';
import { PromotionCard } from './PromotionCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { addDays, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { CalendarIcon, SlidersHorizontal } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { DateRange } from 'react-day-picker';

type PromotionListProps = {
  promotions: Promotion[];
  categories: string[];
  cities: string[];
};

export function PromotionList({ promotions, categories, cities }: PromotionListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [city, setCity] = useState('all');
  const [category, setCategory] = useState('all');
  const [date, setDate] = useState<DateRange | undefined>();

  const filteredPromotions = useMemo(() => {
    return promotions.filter((promo) => {
      const searchTermMatch = promo.title.toLowerCase().includes(searchTerm.toLowerCase()) || promo.description.toLowerCase().includes(searchTerm.toLowerCase());
      const cityMatch = city === 'all' || promo.city === city;
      const categoryMatch = category === 'all' || promo.category === category;
      const dateMatch = !date || (promo.validity >= (date.from || new Date(-8640000000000000)) && promo.validity <= (date.to || new Date(8640000000000000)));
      
      return searchTermMatch && cityMatch && categoryMatch && dateMatch;
    });
  }, [promotions, searchTerm, city, category, date]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <Input
          placeholder="Buscar por produto ou descrição..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow"
        />
        <div className="flex gap-4">
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Cidade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Cidades</SelectItem>
              {cities.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Categorias</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>

           <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full md:w-[240px] justify-start text-left font-normal',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, 'LLL dd, y', { locale: ptBR })} -{' '}
                      {format(date.to, 'LLL dd, y', { locale: ptBR })}
                    </>
                  ) : (
                    format(date.from, 'LLL dd, y', { locale: ptBR })
                  )
                ) : (
                  <span>Validade</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
                locale={ptBR}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {filteredPromotions.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPromotions.map((promo) => (
            <PromotionCard key={promo.id} promotion={promo} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h3 className="text-xl font-semibold">Nenhuma promoção encontrada</h3>
          <p className="text-muted-foreground mt-2">Tente ajustar seus filtros ou volte mais tarde.</p>
        </div>
      )}
    </div>
  );
}
