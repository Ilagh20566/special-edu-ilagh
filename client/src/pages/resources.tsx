import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Video, BookOpen, Download, Search, Filter, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ResourceGridSkeleton } from "@/components/loading-skeleton";
import type { Resource } from "@shared/schema";

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: resources = [], isLoading, error } = useQuery<Resource[]>({
    queryKey: ['/api/resources', selectedCategory],
    queryFn: async () => {
      const url = selectedCategory === 'all' 
        ? '/api/resources' 
        : `/api/resources?category=${selectedCategory}`;
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch resources');
      return res.json();
    },
    enabled: true,
  });

  const categories = [
    { id: "all", label: "الكل" },
    { id: "worksheets", label: "أوراق عمل" },
    { id: "guides", label: "أدلة" },
    { id: "videos", label: "فيديوهات" },
    { id: "articles", label: "مقالات" }
  ];

  const getResourceIcon = (category: string) => {
    switch (category) {
      case "worksheets":
        return FileText;
      case "guides":
        return BookOpen;
      case "videos":
        return Video;
      case "articles":
        return BookOpen;
      default:
        return FileText;
    }
  };

  const getResourceColor = (category: string) => {
    switch (category) {
      case "worksheets":
        return "bg-primary";
      case "guides":
        return "bg-secondary";
      case "videos":
        return "bg-accent";
      case "articles":
        return "bg-muted";
      default:
        return "bg-primary";
    }
  };

  const getTargetGroupLabel = (group: string) => {
    const labels: Record<string, string> = {
      teachers: "معلمون",
      students: "طلاب",
      parents: "أولياء أمور",
      administrators: "إداريون"
    };
    return labels[group] || group;
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.includes(searchQuery) || resource.description.includes(searchQuery);
    return matchesSearch;
  });

  return (
    <div className="min-h-screen py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-page-title">
            مكتبة الموارد التعليمية
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            مجموعة شاملة من الموارد التعليمية المتخصصة في التربية الخاصة
          </p>
        </div>

        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto mb-6">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="ابحث عن الموارد..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 text-base"
              data-testid="input-search"
            />
          </div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="inline-flex" data-testid="tabs-categories">
                {categories.map((category) => (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    data-testid={`tab-${category.id}`}
                  >
                    {category.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value={selectedCategory} className="mt-0">
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>حدث خطأ</AlertTitle>
                  <AlertDescription>
                    عذراً، حدث خطأ أثناء تحميل الموارد. يرجى المحاولة مرة أخرى.
                  </AlertDescription>
                </Alert>
              )}

              {isLoading ? (
                <ResourceGridSkeleton />
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredResources.map((resource) => {
                      const ResourceIcon = getResourceIcon(resource.category);
                      const resourceColor = getResourceColor(resource.category);
                      
                      return (
                        <Card key={resource.id} className="hover-elevate flex flex-col" data-testid={`card-resource-${resource.id}`}>
                          <CardHeader className="flex-1">
                            <div className={`w-12 h-12 rounded-md ${resourceColor} text-white flex items-center justify-center mb-4`}>
                              <ResourceIcon className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-lg leading-snug">{resource.title}</CardTitle>
                            <CardDescription className="text-sm leading-relaxed">
                              {resource.description}
                            </CardDescription>
                            <div className="flex flex-wrap gap-2 pt-3">
                              {resource.targetGroup.map((group, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {getTargetGroupLabel(group)}
                                </Badge>
                              ))}
                            </div>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <Button 
                              variant="outline" 
                              className="w-full"
                              onClick={() => {
                                if (resource.downloadUrl) {
                                  window.open(resource.downloadUrl, '_blank');
                                }
                              }}
                              disabled={!resource.downloadUrl}
                              data-testid={`button-download-${resource.id}`}
                            >
                              <Download className="ml-2 h-4 w-4" />
                              {resource.downloadUrl ? "تحميل" : "قريباً"}
                            </Button>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {!isLoading && filteredResources.length === 0 && (
                    <div className="text-center py-16" data-testid="text-no-results">
                      <Filter className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold mb-2">لا توجد نتائج</h3>
                      <p className="text-muted-foreground">
                        جرب البحث بكلمات مختلفة أو اختر فئة أخرى
                      </p>
                    </div>
                  )}
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-16 bg-card rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">هل تحتاج إلى مورد معين؟</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            إذا كنت تبحث عن مورد تعليمي معين ولم تجده، لا تتردد في التواصل معنا
          </p>
          <Button data-testid="button-request-resource">
            طلب مورد جديد
          </Button>
        </div>
      </div>
    </div>
  );
}
