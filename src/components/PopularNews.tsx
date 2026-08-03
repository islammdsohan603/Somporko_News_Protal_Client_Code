import Link from "next/link";
import { popularNews } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function PopularNews() {
  return (
    <section className="mb-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">জনপ্রিয় খবর</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {popularNews.map((item, i) => (
            <div key={item.rank}>
              {i > 0 && <Separator />}
              <Link href={`/news/${item.slug}`}>
                <div className="flex items-center gap-4 px-6 py-3.5 hover:bg-muted/50 transition-colors cursor-pointer group">
                  <span className="text-lg font-bold text-primary/25 group-hover:text-primary/50 transition-colors w-6 text-center shrink-0 tabular-nums">
                    {item.rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className=" font-medium leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {item.title}
                    </p>
                    <p className=" text-muted-foreground mt-0.5">{item.views}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
