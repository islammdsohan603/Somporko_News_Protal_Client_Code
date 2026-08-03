import Link from "next/link";
import { editorPicks } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

export default function EditorPicks() {
  return (
    <section className="mb-10">
      <div className="flex items-center gap-2 mb-5">
        <Star className="size-5 text-amber-500 fill-amber-500" />
        <h2 className="text-xl font-bold">সম্পাদকের পছন্দ</h2>
      </div>

      <div className="grid gap-4">
        {editorPicks.map((article) => (
          <Link key={article.id} href={`/news/${article.slug}`}>
            <Card className="group h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-muted to-muted/50 relative overflow-hidden hidden">
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                <Badge className="absolute top-2 right-2 text-[16px] bg-amber-500 text-white border-0">
                  সম্পাদকের পছন্দ
                </Badge>
              </div>
              <CardContent className="p-4 space-y-2">
                <Badge variant="outline" className="text-[16px] border-dashed">
                  {article.category}
                </Badge>
                <h3 className="font-semibold  leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className=" text-muted-foreground line-clamp-2">{article.excerpt}</p>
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
