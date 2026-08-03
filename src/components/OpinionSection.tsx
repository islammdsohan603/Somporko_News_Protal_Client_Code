import Link from "next/link";
import { opinions } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquareText, ArrowRight } from "lucide-react";

export default function OpinionSection() {
  return (
    <section className="mb-10">
      <div className="flex items-center gap-2 mb-5">
        <MessageSquareText className="size-5 text-primary" />
        <h2 className="text-xl font-bold">মতামত</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {opinions.map((op) => (
          <Link key={op.id} href={`/news/${op.slug}`}>
            <Card className="group h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
              <CardContent className="p-5 space-y-3">
                <h3 className="font-semibold  leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {op.title}
                </h3>
                <p className=" text-muted-foreground leading-relaxed line-clamp-3">
                  {op.excerpt}
                </p>
                <div className="pt-2 border-t border-border">
                  <p className=" font-medium">{op.author}</p>
                  <p className="text-[16px] text-muted-foreground">{op.authorRole}</p>
                  <p className="text-[16px] text-muted-foreground mt-0.5">{op.date}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
