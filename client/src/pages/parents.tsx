import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, MessageCircle, CheckCircle, HelpCircle } from "lucide-react";
import { Link } from "wouter";
import parentsImage from "@assets/generated_images/parent_teacher_meeting.png";

export default function Parents() {
  const resources = [
    {
      title: "إرشادات تربوية",
      description: "نصائح عملية لدعم أطفالكم في المنزل",
      icon: Heart,
      color: "bg-primary"
    },
    {
      title: "التواصل مع المعلمين",
      description: "كيفية بناء شراكة فعالة مع المدرسة",
      icon: MessageCircle,
      color: "bg-secondary"
    },
    {
      title: "مصادر تعليمية",
      description: "أنشطة منزلية لتعزيز التعلم",
      icon: BookOpen,
      color: "bg-accent"
    }
  ];

  const tips = [
    "فهم احتياجات طفلك الخاصة",
    "التواصل الفعال مع فريق التعليم",
    "أنشطة تعزيز المهارات في المنزل",
    "الدعم النفسي والعاطفي",
    "المشاركة في تطوير الخطة التعليمية",
    "الموازنة بين التوقعات والواقع"
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-accent/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">
                دعم لأولياء الأمور
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                نساعد أولياء الأمور في فهم احتياجات أبنائهم ونقدم الإرشادات اللازمة لدعمهم في رحلتهم التعليمية.
              </p>
              <div className="flex gap-4">
                <Link href="/resources">
                  <Button size="lg" data-testid="button-browse-guides">
                    <BookOpen className="ml-2 h-5 w-5" />
                    تصفح الأدلة
                  </Button>
                </Link>
                <Link href="/faq">
                  <Button size="lg" variant="outline" data-testid="button-faq">
                    <HelpCircle className="ml-2 h-5 w-5" />
                    الأسئلة الشائعة
                  </Button>
                </Link>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img 
                src={parentsImage} 
                alt="أولياء الأمور والمعلمون"
                className="w-full h-full object-cover"
                data-testid="img-parents"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" data-testid="text-resources-title">
            موارد خاصة لأولياء الأمور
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
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-tips-title">
              نصائح مهمة لأولياء الأمور
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tips.map((tip, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 p-4 rounded-md hover-elevate"
                  data-testid={`tip-${index}`}
                >
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-base">{tip}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Card className="p-8">
                <CardHeader>
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-2xl mb-4">انضموا إلى مجتمعنا</CardTitle>
                  <CardDescription className="text-base leading-relaxed mb-6">
                    تواصلوا مع أولياء أمور آخرين وشاركوا التجارب والخبرات
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Link href="/contact">
                      <Button data-testid="button-join-community">
                        <Heart className="ml-2 h-5 w-5" />
                        انضم للمجتمع
                      </Button>
                    </Link>
                    <Link href="/resources">
                      <Button variant="outline" data-testid="button-view-resources">
                        عرض الموارد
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
