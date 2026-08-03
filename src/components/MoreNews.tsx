import Link from "next/link";
import { moreNews } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function MoreNews() {
  return (
    <section className="mb-10">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {moreNews.map((article) => (
          <Link key={article.id} href={`/news/${article.slug}`}>
            <Card className="group overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 h-full">
              <div className="h-36 bg-gradient-to-br from-muted to-muted/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
              </div>
              <CardContent className="p-4 space-y-2">
                <Badge variant="outline" className="text-[16px] border-dashed">
                  {article.category}
                </Badge>
                <h3 className="font-semibold  leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className=" text-muted-foreground">
                  {article.author} · {article.time}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
