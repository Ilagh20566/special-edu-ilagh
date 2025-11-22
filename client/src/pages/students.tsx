import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Puzzle, Smile, Star, Heart, Sparkles } from "lucide-react";
import { Link } from "wouter";
import studentsImage from "@assets/generated_images/students_engaged_learning.png";

export default function Students() {
  const activities = [
    {
      title: "ألعاب تعليمية",
      description: "أنشطة ممتعة لتعزيز التعلم",
      icon: Puzzle,
      color: "bg-primary"
    },
    {
      title: "قصص تفاعلية",
      description: "قصص مبسطة وجذابة",
      icon: BookOpen,
      color: "bg-secondary"
    },
    {
      title: "تمارين مرحة",
      description: "تدريبات بسيطة وممتعة",
      icon: Star,
      color: "bg-accent"
    }
  ];

  const features = [
    { icon: Smile, text: "محتوى مبسط وسهل الفهم" },
    { icon: Heart, text: "أنشطة تفاعلية ممتعة" },
    { icon: Sparkles, text: "مواد بصرية جذابة" },
    { icon: Star, text: "تعلم بالسرعة المناسبة" }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-2xl overflow-hidden">
              <img 
                src={studentsImage} 
                alt="طلاب التربية الخاصة"
                className="w-full h-full object-cover"
                data-testid="img-students"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">
                تعلم وامرح معنا
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                نوفر للطلاب محتوى تعليمي مبسط وأنشطة ممتعة تساعدهم على التعلم بطريقة سهلة ومرحة.
              </p>
              <div className="flex gap-4">
                <Link href="/resources">
                  <Button size="lg" data-testid="button-explore-activities">
                    <Puzzle className="ml-2 h-5 w-5" />
                    اكتشف الأنشطة
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" data-testid="text-activities-title">
            أنشطة ممتعة للتعلم
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {activities.map((activity, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-activity-${index}`}>
                <CardHeader>
                  <div className={`w-16 h-16 rounded-md ${activity.color} text-white flex items-center justify-center mb-4 mx-auto`}>
                    <activity.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl text-center">{activity.title}</CardTitle>
                  <CardDescription className="text-base text-center leading-relaxed">
                    {activity.description}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" data-testid="text-features-title">
              لماذا التعلم معنا ممتع؟
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="p-6 hover-elevate" data-testid={`card-feature-${index}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-lg font-medium">{feature.text}</span>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Card className="p-8 bg-gradient-to-b from-primary/5 to-transparent">
                <CardHeader>
                  <CardTitle className="text-2xl mb-4">ابدأ رحلة التعلم!</CardTitle>
                  <CardDescription className="text-base leading-relaxed mb-6">
                    استمتع بالتعلم مع مجموعة متنوعة من الأنشطة والألعاب التعليمية
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/resources">
                    <Button size="lg" data-testid="button-start-learning">
                      <Star className="ml-2 h-5 w-5" />
                      ابدأ الآن
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
