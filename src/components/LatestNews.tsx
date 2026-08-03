import Link from "next/link";
import { latestNews, badgeColors } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function LatestNews() {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold">সর্বশেষ খবর</h2>
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/category" />}>
          সব দেখুন <ArrowRight className="size-4" />
        </Button>
      </div>

      <div className="space-y-3">
        {latestNews.map((article) => (
          <Link key={article.id} href={`/news/${article.slug}`}>
            <Card className="group transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 mb-4">
              <CardContent className="py-4 flex items-center gap-4">
                {article.badge && (
                  <Badge
                    className="shrink-0 text-[16px] px-2 py-0.5"
                    variant={
                      badgeColors[article.badge] as "destructive" | "default" | "secondary"
                    }
                  >
                    {article.badge}
                  </Badge>
                )}
                <div className="flex-1 min-w-0">
                  <Badge variant="outline" className="text-[16px] mb-1.5 border-dashed">
                    {article.category}
                  </Badge>
                  <h3 className="font-semibold  leading-snug group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1  text-muted-foreground">
                    <span>{article.time}</span>
                    <span className="text-border">·</span>
                    <span>{article.author}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
