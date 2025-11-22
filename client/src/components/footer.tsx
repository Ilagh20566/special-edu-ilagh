import { Link } from "wouter";
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-card border-t mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary">التربية الخاصة</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              موقع معلوماتي شامل يقدم موارد تعليمية وأدوات متخصصة للمعلمين والطلاب وأولياء الأمور والإداريين في مجال التربية الخاصة.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/resources" data-testid="footer-link-resources">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer hover-elevate px-2 py-1 rounded-md inline-block">
                    مكتبة الموارد
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/faq" data-testid="footer-link-faq">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer hover-elevate px-2 py-1 rounded-md inline-block">
                    الأسئلة الشائعة
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact" data-testid="footer-link-contact">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer hover-elevate px-2 py-1 rounded-md inline-block">
                    اتصل بنا
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">الفئات المستهدفة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/teachers" data-testid="footer-link-teachers">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer hover-elevate px-2 py-1 rounded-md inline-block">
                    المعلمون
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/students" data-testid="footer-link-students">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer hover-elevate px-2 py-1 rounded-md inline-block">
                    الطلاب
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/parents" data-testid="footer-link-parents">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer hover-elevate px-2 py-1 rounded-md inline-block">
                    أولياء الأمور
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/administrators" data-testid="footer-link-administrators">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer hover-elevate px-2 py-1 rounded-md inline-block">
                    الإداريون
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@special-education.com</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span dir="ltr">+966 12 345 6789</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>المملكة العربية السعودية</span>
              </li>
            </ul>
            <div className="flex gap-2 mt-4">
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-social-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-social-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-social-youtube">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>جميع الحقوق محفوظة © {new Date().getFullYear()} - التربية الخاصة</p>
        </div>
      </div>
    </footer>
  );
}
