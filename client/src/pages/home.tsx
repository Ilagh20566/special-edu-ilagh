import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, Heart, Settings, BookOpen, FileText, Video, Download, ChevronLeft } from "lucide-react";
import heroImage from "@assets/generated_images/special_education_classroom_hero.png";
import teachersImage from "@assets/generated_images/teachers_collaboration_planning.png";
import studentsImage from "@assets/generated_images/students_engaged_learning.png";
import parentsImage from "@assets/generated_images/parent_teacher_meeting.png";
import adminsImage from "@assets/generated_images/administrators_resource_planning.png";

export default function Home() {
  const userGroups = [
    {
      title: "المعلمون",
      description: "أدوات وموارد متخصصة لمعلمي التربية الخاصة",
      icon: GraduationCap,
      image: teachersImage,
      link: "/teachers",
      color: "bg-primary/10 text-primary"
    },
    {
      title: "الطلاب",
      description: "محتوى تعليمي مبسط ومصادر ملائمة",
      icon: Users,
      image: studentsImage,
      link: "/students",
      color: "bg-secondary/30 text-secondary-foreground"
    },
    {
      title: "أولياء الأمور",
      description: "إرشادات ونصائح لدعم أبنائكم",
      icon: Heart,
      image: parentsImage,
      link: "/parents",
      color: "bg-accent/30 text-accent-foreground"
    },
    {
      title: "الإداريون",
      description: "أدوات إدارية وتخطيط موارد",
      icon: Settings,
      image: adminsImage,
      link: "/administrators",
      color: "bg-muted text-muted-foreground"
    }
  ];

  const resources = [
    {
      title: "أوراق عمل تعليمية",
      description: "مجموعة متنوعة من أوراق العمل القابلة للطباعة",
      icon: FileText,
      count: "150+",
      color: "bg-primary"
    },
    {
      title: "أدلة تعليمية",
      description: "أدلة شاملة للمعلمين والمختصين",
      icon: BookOpen,
      count: "80+",
      color: "bg-secondary"
    },
    {
      title: "فيديوهات تعليمية",
      description: "محتوى مرئي تفاعلي وشروحات",
      icon: Video,
      count: "120+",
      color: "bg-accent"
    }
  ];

  const stats = [
    { label: "مورد تعليمي", value: "350+" },
    { label: "مقالة مفيدة", value: "200+" },
    { label: "فيديو تعليمي", value: "120+" },
    { label: "مستخدم نشط", value: "5000+" }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="فصل التربية الخاصة" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
            مرحباً بك في موقع التربية الخاصة
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-white/90" data-testid="text-hero-description">
            منصة معلوماتية شاملة توفر موارد تعليمية متخصصة لجميع المهتمين بمجال التربية الخاصة
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/resources">
              <Button 
                size="lg" 
                className="text-base md:text-lg backdrop-blur-md bg-primary/90 hover:bg-primary border border-primary-border"
                data-testid="button-explore-resources"
              >
                <BookOpen className="ml-2 h-5 w-5" />
                استكشف الموارد
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base md:text-lg backdrop-blur-md bg-white/10 hover:bg-white/20 text-white border-white/30"
                data-testid="button-contact-us"
              >
                تواصل معنا
                <ChevronLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-section-groups">
              من نخدم؟
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              نقدم محتوى متخصصاً لكل فئة من المهتمين بالتربية الخاصة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userGroups.map((group, index) => (
              <Link key={index} href={group.link}>
                <Card className="h-full hover-elevate active-elevate-2 cursor-pointer overflow-hidden" data-testid={`card-group-${group.link.slice(1)}`}>
                  <div className="aspect-video w-full overflow-hidden">
                    <img 
                      src={group.image} 
                      alt={group.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader className="gap-2">
                    <div className={`w-12 h-12 rounded-md ${group.color} flex items-center justify-center mb-2`}>
                      <group.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{group.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {group.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full" data-testid={`button-discover-${group.link.slice(1)}`}>
                      اكتشف المزيد
                      <ChevronLeft className="mr-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-section-resources">
              مكتبة الموارد التعليمية
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              مجموعة شاملة من المواد التعليمية المتخصصة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {resources.map((resource, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-resource-${index}`}>
                <CardHeader>
                  <div className={`w-14 h-14 rounded-md ${resource.color} text-white flex items-center justify-center mb-4`}>
                    <resource.icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="flex items-center justify-between">
                    <span>{resource.title}</span>
                    <Badge variant="secondary">{resource.count}</Badge>
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/resources">
              <Button size="lg" data-testid="button-view-all-resources">
                <Download className="ml-2 h-5 w-5" />
                عرض جميع الموارد
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-section-stats">
              إحصائيات المنصة
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6" data-testid={`card-stat-${index}`}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-title">
            ابدأ رحلتك التعليمية الآن
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف المستخدمين واستفد من مواردنا التعليمية المتخصصة
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/resources">
              <Button size="lg" data-testid="button-cta-resources">
                <BookOpen className="ml-2 h-5 w-5" />
                تصفح الموارد
              </Button>
            </Link>
            <Link href="/faq">
              <Button size="lg" variant="outline" data-testid="button-cta-faq">
                الأسئلة الشائعة
                <ChevronLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
