import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsByCategory, getCategoryBySlug, categories } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const cat = getCategoryBySlug(slug);
    if (!cat) return { title: "পাওয়া যায়নি" };
    return { title: `${cat.name} — সম্পর্ক` };
  });
}

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const articles = getNewsByCategory(slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/category" />} className="mb-4">
        <ArrowLeft className="size-4" /> সব ক্যাটাগরি
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardContent className="p-2">
              {categories.map((cat, i) => (
                <div key={cat.slug}>
                  {i > 0 && <Separator className="my-0.5" />}
                  <Link href={`/category/${cat.slug}`}>
                    <Button
                      variant={cat.slug === slug ? "secondary" : "ghost"}
                      className="w-full justify-between h-10"
                    >
                      <span className=" font-medium">{cat.name}</span>
                      <Badge variant="secondary" className="text-[16px] font-normal">
                        {cat.count}টি
                      </Badge>
                    </Button>
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>

        <div className="lg:col-span-3 space-y-6">
          <div>
            <h1 className="text-2xl font-bold mb-2">{category.name}</h1>
            <p className=" text-muted-foreground">{category.description}</p>
          </div>

          {articles.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                এই ক্যাটাগরিতে কোনো সংবাদ পাওয়া যায়নি।
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {articles.map((article, i) => (
                <div key={article.id}>
                  {i > 0 && <Separator />}
                  <Link href={`/news/${article.slug}`}>
                    <Card className="group transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 border-0 shadow-none">
                      <CardContent className="p-4 flex gap-4">
                        <div className="w-28 h-20 rounded-lg bg-muted shrink-0 overflow-hidden">
                          <div className="w-full h-full bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="flex items-center gap-2">
                            {article.badge && (
                              <Badge
                                className="text-[16px] px-2 py-0.5"
                                variant={
                                  article.badge === "ব্রেকিং" ? "destructive" : article.badge === "শীর্ষ সংবাদ" ? "default" : "secondary"
                                }
                              >
                                {article.badge}
                              </Badge>
                            )}
                          </div>
                          <h3 className="font-semibold  leading-snug group-hover:text-primary transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                          <p className=" text-muted-foreground line-clamp-1">{article.excerpt}</p>
                          <div className="flex items-center gap-2  text-muted-foreground">
                            <span>{article.author}</span>
                            <span className="text-border">·</span>
                            <span>{article.time}</span>
                            {article.views && (
                              <>
                                <span className="text-border">·</span>
                                <span>{article.views} ভিউ</span>
                              </>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
