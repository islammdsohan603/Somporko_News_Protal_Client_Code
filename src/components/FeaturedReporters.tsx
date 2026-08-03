import Link from "next/link";
import { reporters } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function FeaturedReporters() {
  const featured = reporters.slice(0, 3);

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold">রিপোর্টারদের পছন্দ</h2>
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/reporters" />}>
          সব রিপোর্টার <ArrowRight className="size-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {featured.map((r) => (
          <Card key={r.slug} className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="size-11 ring-2 ring-primary/10 ring-offset-2 ring-offset-background">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold ">
                    {r.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="font-semibold  truncate">{r.name}</p>
                  <p className=" text-muted-foreground truncate">{r.role}</p>
                </div>
              </div>
              <p className=" text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                {r.bio}
              </p>
              <Button variant="ghost" size="sm" nativeButton={false} className="px-0 text-primary h-8" render={<Link href={`/reporters/${r.slug}`} />}>
                সাংবাদিক প্রফাইল <ArrowRight className="size-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
