import Link from "next/link";
import { reporters } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return reporters.map((r) => ({ slug: r.slug }));
}

export default async function ReporterDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const reporter = reporters.find((r) => r.slug === slug) || reporters[0];

  const recentArticles = [
    { title: "সংসদের ভেতরে: বিরোধী দলের সাথে এক দিন", time: "২ ঘন্টা আগে", category: "রাজনীতি" },
    { title: "সংসদে নারী প্রতিনিধিত্ব: অগ্রগতি এবং চ্যালেঞ্জ", time: "১ দিন আগে", category: "রাজনীতি" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/reporters" />} className="mb-6">
        <ArrowLeft className="size-4" /> সব রিপোর্টার
      </Button>

      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-primary/80 p-8">
          <div className="flex items-center gap-6">
            <Avatar className="size-20 ring-4 ring-white/20 ring-offset-0">
              <AvatarFallback className="bg-white/20 text-white font-bold text-3xl">
                {reporter.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="text-primary-foreground">
              <h1 className="text-2xl font-bold mb-1">{reporter.name}</h1>
              <p className="text-primary-foreground/80">{reporter.role}</p>
              <p className=" text-primary-foreground/60 mt-2 max-w-xl">{reporter.bio}</p>
            </div>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className=" text-muted-foreground mb-0.5">যোগদান</p>
              <p className="font-semibold">{reporter.joined}</p>
            </div>
            <div className="text-center">
              <p className=" text-muted-foreground mb-0.5">নিবন্ধ</p>
              <p className="font-semibold">{reporter.articles}টি</p>
            </div>
            <div className="text-center">
              <p className=" text-muted-foreground mb-0.5">পুরস্কার</p>
              <p className="font-semibold  leading-snug">{reporter.awards}</p>
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="flex gap-3 mb-6">
            <Button>ফলো করুন</Button>
            <Button variant="outline">যোগাযোগ</Button>
          </div>

          <h2 className="text-lg font-bold mb-4">সাম্প্রতিক নিবন্ধ</h2>
          <div className="space-y-3">
            {recentArticles.map((article, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer group">
                <div className="w-20 h-14 rounded-md bg-muted shrink-0" />
                <div className="min-w-0">
                  <Badge variant="outline" className="text-[16px] mb-1 border-dashed">
                    {article.category}
                  </Badge>
                  <p className="text-[20px] font-semibold group-hover:text-primary transition-colors line-clamp-1">
                    {article.title}
                  </p>
                  <p className=" text-muted-foreground mt-0.5">{article.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
