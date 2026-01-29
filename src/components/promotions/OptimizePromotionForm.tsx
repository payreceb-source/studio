"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getPromotionAnalysis } from "@/app/actions";
import { AnalyzePromotionPerformanceOutput } from "@/ai/flows/analyze-promotion-performance";

const formSchema = z.object({
  promotionDescription: z.string().min(1, "A descrição é obrigatória."),
  views: z.coerce.number().int().nonnegative("O número de visualizações deve ser positivo."),
  saves: z.coerce.number().int().nonnegative("O número de salvamentos deve ser positivo."),
  category: z.string({ required_error: "Selecione uma categoria." }),
  city: z.string({ required_error: "Selecione uma cidade." }),
  validity: z.string().min(1, "A validade é obrigatória."),
  targetAudience: z.string().min(1, "O público alvo é obrigatório."),
});

type OptimizeFormProps = {
  categories: string[];
  cities: string[];
};

export function OptimizePromotionForm({ categories, cities }: OptimizeFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzePromotionPerformanceOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      promotionDescription: "Oferta de Refrigerante Cola 2L, pacote com 6 unidades. Preço especial para bares e lanchonetes. Compre agora!",
      views: 520,
      saves: 15,
      validity: "Próximos 7 dias",
      targetAudience: "Bares e lanchonetes",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);
    const result = await getPromotionAnalysis(values);
    setAnalysisResult(result);
    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Dados da Promoção</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="promotionDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição da Promoção</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Descreva sua promoção..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="views"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Visualizações</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="saves"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Salvamentos</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
               <div className="grid grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Categoria</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger></FormControl>
                        <SelectContent>{categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Cidade</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger></FormControl>
                        <SelectContent>{cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
               <div className="grid grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="validity"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Validade</FormLabel>
                        <FormControl><Input placeholder="Ex: 7 dias" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
                 <FormField
                    control={form.control}
                    name="targetAudience"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Público Alvo</FormLabel>
                        <FormControl><Input placeholder="Ex: Mercados pequenos" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
               </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Analisar Performance
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <div className="space-y-4">
        <Card className="min-h-[300px] flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                    <Wand2 className="text-primary"/>
                    Análise e Sugestões da IA
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
            {isLoading && (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p>Analisando dados...</p>
              </div>
            )}
            {!isLoading && !analysisResult && (
                <div className="text-center text-muted-foreground">
                    <p>Os resultados da análise aparecerão aqui.</p>
                </div>
            )}
            {analysisResult && (
                <div className="text-sm space-y-4">
                    <p className="whitespace-pre-wrap font-sans">{analysisResult.suggestedImprovements}</p>
                </div>
            )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
