import Link from "next/link";
import { categories, moreNews } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function CategoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-6">সব ক্যাটাগরি</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardContent className="p-2">
              {categories.map((cat, i) => (
                <div key={cat.slug}>
                  {i > 0 && <Separator className="my-0.5" />}
                  <Link href={`/category/${cat.slug}`}>
                    <Button
                      variant="ghost"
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

        <div className="lg:col-span-3 space-y-3">
          {moreNews.map((article) => (
            <Link key={article.id} href={`/news/${article.slug}`}>
              <Card className="group transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                <CardContent className="p-4 flex gap-4">
                  <div className="w-28 h-20 rounded-lg bg-muted shrink-0 overflow-hidden">
                    <div className="w-full h-full bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <Badge variant="outline" className="text-[16px] border-dashed">
                      {article.category}
                    </Badge>
                    <h3 className="font-semibold  leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className=" text-muted-foreground line-clamp-1">{article.excerpt}</p>
                    <p className=" text-muted-foreground">
                      {article.author} · {article.time}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
