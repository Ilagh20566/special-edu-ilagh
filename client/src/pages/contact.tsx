import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      value: "info@special-education.com",
      color: "bg-primary"
    },
    {
      icon: Phone,
      title: "الهاتف",
      value: "+966 12 345 6789",
      color: "bg-secondary"
    },
    {
      icon: MapPin,
      title: "العنوان",
      value: "المملكة العربية السعودية",
      color: "bg-accent"
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      value: "الأحد - الخميس: 8 صباحاً - 4 مساءً",
      color: "bg-muted"
    }
  ];

  return (
    <div className="min-h-screen py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-page-title">
            تواصل معنا
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            نحن هنا للإجابة على استفساراتك ومساعدتك
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">معلومات الاتصال</CardTitle>
                <CardDescription className="text-base">
                  يمكنكم التواصل معنا من خلال القنوات التالية
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-4"
                    data-testid={`contact-info-${index}`}
                  >
                    <div className={`w-12 h-12 rounded-md ${info.color} text-white flex items-center justify-center flex-shrink-0`}>
                      <info.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{info.title}</h3>
                      <p className="text-muted-foreground text-sm" dir={info.title === "الهاتف" ? "ltr" : "rtl"}>
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-b from-primary/5 to-transparent">
              <CardHeader>
                <MessageCircle className="h-10 w-10 text-primary mb-2" />
                <CardTitle className="text-xl">نرحب بملاحظاتكم</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  آراؤكم واقتراحاتكم تساعدنا على تحسين خدماتنا وتطوير محتوانا بما يلبي احتياجاتكم
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">أرسل رسالة</CardTitle>
              <CardDescription className="text-base">
                املأ النموذج أدناه وسنتواصل معك في أقرب وقت
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" data-testid="form-contact">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base">الاسم</Label>
                  <Input 
                    id="name" 
                    placeholder="أدخل اسمك الكامل"
                    className="text-base"
                    data-testid="input-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base">البريد الإلكتروني</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="example@email.com"
                    className="text-base"
                    data-testid="input-email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base">رقم الهاتف (اختياري)</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="+966 5X XXX XXXX"
                    dir="ltr"
                    className="text-base"
                    data-testid="input-phone"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-base">الموضوع</Label>
                  <Input 
                    id="subject" 
                    placeholder="موضوع الرسالة"
                    className="text-base"
                    data-testid="input-subject"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-base">الرسالة</Label>
                  <Textarea 
                    id="message" 
                    placeholder="اكتب رسالتك هنا..."
                    rows={6}
                    className="text-base resize-none"
                    data-testid="textarea-message"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full text-base"
                  data-testid="button-submit"
                >
                  <Send className="ml-2 h-5 w-5" />
                  إرسال الرسالة
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">عن الموقع</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            موقع التربية الخاصة هو منصة معلوماتية شاملة تهدف إلى توفير موارد تعليمية متخصصة لجميع المهتمين بمجال التربية الخاصة. نسعى لدعم المعلمين والطلاب وأولياء الأمور والإداريين من خلال تقديم محتوى عالي الجودة وأدوات عملية تساعد في تحسين جودة التعليم الخاص.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            نؤمن بأن كل طالب يستحق فرصة متساوية للتعلم والنمو، ونعمل باستمرار على تطوير مواردنا وخدماتنا لتلبية الاحتياجات المتنوعة لمجتمع التربية الخاصة.
          </p>
        </div>
      </div>
    </div>
  );
}
