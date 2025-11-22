import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, TrendingUp, Users, FileText, CheckCircle, BarChart } from "lucide-react";
import { Link } from "wouter";
import adminsImage from "@assets/generated_images/administrators_resource_planning.png";

export default function Administrators() {
  const tools = [
    {
      title: "تخطيط الموارد",
      description: "أدوات لإدارة وتنظيم الموارد التعليمية",
      icon: Settings,
      color: "bg-primary"
    },
    {
      title: "تقارير وإحصائيات",
      description: "أدوات تحليل الأداء والتقييم",
      icon: BarChart,
      color: "bg-secondary"
    },
    {
      title: "إدارة الفريق",
      description: "تنظيم وتنسيق فريق التعليم الخاص",
      icon: Users,
      color: "bg-accent"
    }
  ];

  const features = [
    "نماذج إدارية جاهزة",
    "أدوات تخطيط البرامج التعليمية",
    "أنظمة التقييم والمتابعة",
    "إرشادات السياسات والإجراءات",
    "أدوات تطوير الكوادر",
    "تقارير شاملة ومفصلة"
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-2xl overflow-hidden">
              <img 
                src={adminsImage} 
                alt="الإداريون والمختصون"
                className="w-full h-full object-cover"
                data-testid="img-administrators"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">
                أدوات للإداريين
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                نوفر للإداريين والمختصين أدوات شاملة لإدارة برامج التربية الخاصة بكفاءة وفعالية.
              </p>
              <div className="flex gap-4">
                <Link href="/resources">
                  <Button size="lg" data-testid="button-explore-tools">
                    <Settings className="ml-2 h-5 w-5" />
                    استكشف الأدوات
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" data-testid="button-contact">
                    تواصل معنا
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" data-testid="text-tools-title">
            أدوات إدارية متخصصة
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {tools.map((tool, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-tool-${index}`}>
                <CardHeader>
                  <div className={`w-14 h-14 rounded-md ${tool.color} text-white flex items-center justify-center mb-4`}>
                    <tool.icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-xl">{tool.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {tool.description}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-features-title">
              ما نوفره للإداريين
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 p-4 rounded-md hover-elevate"
                  data-testid={`feature-${index}`}
                >
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-base">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Card className="p-8">
                <CardHeader>
                  <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-2xl mb-4">تطوير مستمر</CardTitle>
                  <CardDescription className="text-base leading-relaxed mb-6">
                    نعمل باستمرار على تحديث وتطوير أدواتنا لتلبية احتياجات الإداريين
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Link href="/resources">
                      <Button data-testid="button-access-tools">
                        <FileText className="ml-2 h-5 w-5" />
                        الوصول للأدوات
                      </Button>
                    </Link>
                    <Link href="/faq">
                      <Button variant="outline" data-testid="button-learn-more">
                        معرفة المزيد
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
