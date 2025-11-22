import { useQuery } from "@tanstack/react-query";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { HelpCircle, Mail, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import type { FAQ } from "@shared/schema";

export default function FAQ() {
  const { data: faqs = [], isLoading, error } = useQuery<FAQ[]>({
    queryKey: ["/api/faqs"],
    enabled: true,
  });

  const groupedFAQs = faqs.reduce((acc, faq) => {
    if (!acc[faq.category]) {
      acc[faq.category] = [];
    }
    acc[faq.category].push(faq);
    return acc;
  }, {} as Record<string, FAQ[]>);

  const getCategoryTitle = (category: string) => {
    const titles: Record<string, string> = {
      general: "أسئلة عامة",
      teachers: "للمعلمين",
      parents: "لأولياء الأمور",
      administrators: "للإداريين"
    };
    return titles[category] || category;
  };

  const faqCategories = Object.entries(groupedFAQs).map(([category, categoryFaqs]) => ({
    title: getCategoryTitle(category),
    icon: HelpCircle,
    faqs: categoryFaqs
  }));

  return (
    <div className="min-h-screen py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-page-title">
            الأسئلة الشائعة
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            إجابات على الأسئلة الأكثر شيوعاً حول التربية الخاصة
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6 max-w-4xl mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>حدث خطأ</AlertTitle>
            <AlertDescription>
              عذراً، حدث خطأ أثناء تحميل الأسئلة الشائعة. يرجى المحاولة مرة أخرى.
            </AlertDescription>
          </Alert>
        )}

        {isLoading ? (
          <div className="max-w-4xl mx-auto space-y-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Skeleton className="w-10 h-10 rounded-md" />
                    <Skeleton className="h-8 w-48" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, j) => (
                      <Skeleton key={j} className="h-12 w-full" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex} data-testid={`card-category-${categoryIndex}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <category.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem 
                        key={faq.id} 
                        value={`item-${faq.id}`}
                        data-testid={`accordion-item-${categoryIndex}-${faqIndex}`}
                      >
                        <AccordionTrigger className="text-right text-base font-medium">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-16 max-w-3xl mx-auto">
          <Card className="bg-gradient-to-b from-primary/5 to-transparent">
            <CardHeader className="text-center">
              <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl mb-2">لم تجد إجابة لسؤالك؟</CardTitle>
              <CardDescription className="text-base">
                فريقنا جاهز للإجابة على جميع استفساراتك
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link href="/contact">
                <Button size="lg" data-testid="button-contact-us">
                  <Mail className="ml-2 h-5 w-5" />
                  تواصل معنا
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
