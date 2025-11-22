import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, FileText, Users, Lightbulb, Download, Video, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import teachersImage from "@assets/generated_images/teachers_collaboration_planning.png";

export default function Teachers() {
  const resources = [
    {
      title: "خطط دراسية فردية",
      description: "نماذج وأدوات لإعداد خطط تعليمية مخصصة",
      icon: FileText,
      color: "bg-primary"
    },
    {
      title: "استراتيجيات التدريس",
      description: "أساليب وتقنيات حديثة في التعليم الخاص",
      icon: Lightbulb,
      color: "bg-secondary"
    },
    {
      title: "إدارة الصف",
      description: "نصائح وإرشادات لإدارة فصول التربية الخاصة",
      icon: Users,
      color: "bg-accent"
    }
  ];

  const benefits = [
    "أوراق عمل جاهزة قابلة للتخصيص",
    "أدوات تقييم شاملة للطلاب",
    "استراتيجيات تدريس مثبتة علمياً",
    "نماذج خطط تعليمية فردية",
    "فيديوهات تدريبية متخصصة",
    "مجتمع للتواصل وتبادل الخبرات"
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">
                موارد للمعلمين
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                نوفر لمعلمي التربية الخاصة مجموعة شاملة من الأدوات والموارد التعليمية المتخصصة لمساعدتهم في تقديم تعليم فعال ومؤثر.
              </p>
              <div className="flex gap-4">
                <Link href="/resources">
                  <Button size="lg" data-testid="button-browse-resources">
                    <BookOpen className="ml-2 h-5 w-5" />
                    تصفح الموارد
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" data-testid="button-contact">
                    تواصل معنا
                  </Button>
                </Link>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img 
                src={teachersImage} 
                alt="معلمو التربية الخاصة"
                className="w-full h-full object-cover"
                data-testid="img-teachers"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" data-testid="text-resources-title">
            أدوات ومواد تعليمية متخصصة
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {resources.map((resource, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-resource-${index}`}>
                <CardHeader>
                  <div className={`w-14 h-14 rounded-md ${resource.color} text-white flex items-center justify-center mb-4`}>
                    <resource.icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-xl">{resource.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-benefits-title">
              ما نقدمه للمعلمين
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 p-4 rounded-md hover-elevate"
                  data-testid={`benefit-${index}`}
                >
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-base">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Card className="p-8">
                <CardHeader>
                  <CardTitle className="text-2xl mb-4">هل تحتاج إلى مساعدة؟</CardTitle>
                  <CardDescription className="text-base leading-relaxed mb-6">
                    فريقنا المتخصص جاهز لمساعدتك في اختيار الموارد المناسبة والإجابة على استفساراتك
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Link href="/faq">
                      <Button variant="outline" data-testid="button-faq">
                        الأسئلة الشائعة
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button data-testid="button-contact-support">
                        تواصل مع الدعم
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
