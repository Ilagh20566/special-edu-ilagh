import { type Resource, type FAQ } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllResources(): Promise<Resource[]>;
  getResourceById(id: string): Promise<Resource | undefined>;
  getResourcesByCategory(category: string): Promise<Resource[]>;
  getAllFAQs(): Promise<FAQ[]>;
  getFAQById(id: string): Promise<FAQ | undefined>;
}

export class MemStorage implements IStorage {
  private resources: Map<string, Resource>;
  private faqs: Map<string, FAQ>;

  constructor() {
    this.resources = new Map();
    this.faqs = new Map();
    this.initializeData();
  }

  private initializeData() {
    const initialResources: Resource[] = [
      {
        id: "1",
        title: "أوراق عمل للقراءة والكتابة",
        description: "مجموعة شاملة من أوراق العمل لتطوير مهارات القراءة والكتابة للطلاب ذوي الاحتياجات الخاصة",
        category: "worksheets",
        targetGroup: ["teachers", "students"],
        downloadUrl: "/downloads/resource-1.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "2",
        title: "دليل استراتيجيات التدريس",
        description: "دليل كامل لأفضل استراتيجيات التدريس في التربية الخاصة مع أمثلة تطبيقية",
        category: "guides",
        targetGroup: ["teachers", "administrators"],
        downloadUrl: "/downloads/resource-2.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "3",
        title: "فيديوهات تعليمية تفاعلية",
        description: "سلسلة من الفيديوهات التعليمية المصممة خصيصاً للتربية الخاصة",
        category: "videos",
        targetGroup: ["students", "parents"],
        downloadUrl: "/downloads/resource-3.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "4",
        title: "أنشطة تنمية المهارات الاجتماعية",
        description: "أنشطة عملية لتطوير المهارات الاجتماعية والتواصل",
        category: "worksheets",
        targetGroup: ["teachers", "parents"],
        downloadUrl: "/downloads/resource-4.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "5",
        title: "دليل أولياء الأمور الشامل",
        description: "دليل متكامل لمساعدة أولياء الأمور في دعم أبنائهم ذوي الاحتياجات الخاصة",
        category: "guides",
        targetGroup: ["parents"],
        downloadUrl: "/downloads/resource-5.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "6",
        title: "تمارين الرياضيات المبسطة",
        description: "تمارين رياضيات مبسطة مع شروحات مصورة وخطوات واضحة",
        category: "worksheets",
        targetGroup: ["teachers", "students"],
        downloadUrl: "/downloads/resource-6.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "7",
        title: "دروس فيديو للمهارات الحياتية",
        description: "فيديوهات تعليمية للمهارات الحياتية الأساسية",
        category: "videos",
        targetGroup: ["students", "parents"],
        downloadUrl: "/downloads/resource-7.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "8",
        title: "نماذج التقييم والمتابعة",
        description: "نماذج جاهزة لتقييم ومتابعة تقدم الطلاب",
        category: "guides",
        targetGroup: ["teachers", "administrators"],
        downloadUrl: "/downloads/resource-8.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "9",
        title: "أنشطة الفنون والحرف",
        description: "أنشطة فنية وحرفية مناسبة لجميع القدرات",
        category: "worksheets",
        targetGroup: ["teachers", "students", "parents"],
        downloadUrl: "/downloads/resource-9.pdf",
        createdAt: new Date().toISOString()
      },
      {
        id: "10",
        title: "مقالات عن استراتيجيات التعليم",
        description: "مجموعة من المقالات المتخصصة في طرق التدريس الحديثة",
        category: "articles",
        targetGroup: ["teachers", "administrators"],
        downloadUrl: "/downloads/resource-10.pdf",
        createdAt: new Date().toISOString()
      }
    ];

    const initialFAQs: FAQ[] = [
      {
        id: "1",
        question: "ما هي التربية الخاصة؟",
        answer: "التربية الخاصة هي نظام تعليمي مصمم خصيصاً لتلبية الاحتياجات الفردية للطلاب ذوي الإعاقات أو الاحتياجات الخاصة. تشمل برامج وخدمات متخصصة تهدف إلى مساعدة هؤلاء الطلاب على تحقيق إمكاناتهم الكاملة.",
        category: "general"
      },
      {
        id: "2",
        question: "من يستفيد من خدمات التربية الخاصة؟",
        answer: "يستفيد من خدمات التربية الخاصة الطلاب الذين لديهم إعاقات تعليمية، جسدية، ذهنية، أو اجتماعية-عاطفية تؤثر على قدرتهم على التعلم في الفصول الدراسية العادية.",
        category: "general"
      },
      {
        id: "3",
        question: "كيف أعد خطة تعليمية فردية فعالة؟",
        answer: "الخطة التعليمية الفردية الفعالة تبدأ بتقييم شامل للطالب، ثم تحديد أهداف واقعية وقابلة للقياس، واختيار استراتيجيات تدريس مناسبة، وتحديد طرق التقييم. يجب مراجعة الخطة بانتظام وتعديلها حسب تقدم الطالب.",
        category: "teachers"
      },
      {
        id: "4",
        question: "كيف أدعم طفلي في المنزل؟",
        answer: "يمكنك دعم طفلك من خلال: توفير بيئة منظمة وهادئة، اتباع روتين يومي ثابت، استخدام التعزيز الإيجابي، التواصل المستمر مع المعلمين، ممارسة الأنشطة التعليمية الممتعة، والتحلي بالصبر والتفهم.",
        category: "parents"
      },
      {
        id: "5",
        question: "كيف نخطط برنامج تربية خاصة فعال؟",
        answer: "يتطلب التخطيط الفعال: تقييم الاحتياجات، تخصيص الموارد المناسبة، توظيف كوادر مؤهلة، توفير التدريب المستمر، إنشاء أنظمة متابعة وتقييم، والتعاون مع الجهات ذات العلاقة.",
        category: "administrators"
      }
    ];

    initialResources.forEach(resource => {
      this.resources.set(resource.id, resource);
    });

    initialFAQs.forEach(faq => {
      this.faqs.set(faq.id, faq);
    });
  }

  async getAllResources(): Promise<Resource[]> {
    return Array.from(this.resources.values());
  }

  async getResourceById(id: string): Promise<Resource | undefined> {
    return this.resources.get(id);
  }

  async getResourcesByCategory(category: string): Promise<Resource[]> {
    return Array.from(this.resources.values()).filter(
      resource => resource.category === category
    );
  }

  async getAllFAQs(): Promise<FAQ[]> {
    return Array.from(this.faqs.values());
  }

  async getFAQById(id: string): Promise<FAQ | undefined> {
    return this.faqs.get(id);
  }
}

export const storage = new MemStorage();
