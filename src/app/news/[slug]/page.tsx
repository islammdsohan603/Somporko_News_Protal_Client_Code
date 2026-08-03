import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsBySlug, getRelatedNews, allNews } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Clock, Eye, MessageCircle, Share2, Bookmark, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return allNews.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const article = getNewsBySlug(slug);
    if (!article) return { title: "পাওয়া যায়নি" };
    return { title: `${article.title} — সম্পর্ক` };
  });
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  const related = getRelatedNews(article, 4);
  const paragraphs = article.content.split("\n\n").filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/" />} className="mb-4">
        <ArrowLeft className="size-4" /> হোমে ফিরে যান
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <article className="lg:col-span-2 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-dashed">
                <Link href={`/category/${article.categorySlug}`}>{article.category}</Link>
              </Badge>
              {article.badge && (
                <Badge variant={article.badge === "ব্রেকিং" ? "destructive" : article.badge === "শীর্ষ সংবাদ" ? "default" : "secondary"}>
                  {article.badge}
                </Badge>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{article.title}</h1>

            <div className="flex items-center gap-4  text-muted-foreground flex-wrap">
              <div className="flex items-center gap-2">
                <Avatar className="size-7">
                  <AvatarFallback className="bg-primary/10 text-primary  font-semibold">
                    {article.author[0]}
                  </AvatarFallback>
                </Avatar>
                {article.authorSlug ? (
                  <Link href={`/reporters/${article.authorSlug}`} className="hover:text-primary transition-colors font-medium">
                    {article.author}
                  </Link>
                ) : (
                  <span className="font-medium">{article.author}</span>
                )}
              </div>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {article.date}
              </span>
              {article.views && (
                <span className="flex items-center gap-1">
                  <Eye className="size-3.5" />
                  {article.views}
                </span>
              )}
              {article.comments !== undefined && (
                <span className="flex items-center gap-1">
                  <MessageCircle className="size-3.5" />
                  {article.comments} মন্তব্য
                </span>
              )}
            </div>
          </div>

          <div className="aspect-video rounded-xl bg-gradient-to-br from-muted to-muted/50" />

          <div className="space-y-4">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-foreground/90">
                {p}
              </p>
            ))}
          </div>

          {article.tags && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className=" font-medium text-muted-foreground">ট্যাগ:</span>
              {article.tags.map((tag) => (
                <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
                  <Badge variant="secondary" className="cursor-pointer">{tag}</Badge>
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="size-3.5" /> শেয়ার
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="size-3.5" /> সংরক্ষণ
            </Button>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-bold text-lg">মন্তব্য করুন</h3>
            <textarea
              className="w-full min-h-[100px] rounded-lg border bg-background px-3 py-2  placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="আপনার মতামত লিখুন..."
            />
            <Button size="sm">মন্তব্য প্রেরণ</Button>
          </div>
        </article>

        <aside className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">সম্পর্কিত সংবাদ</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {related.map((r, i) => (
                <div key={r.id}>
                  {i > 0 && <Separator />}
                  <Link href={`/news/${r.slug}`}>
                    <div className="px-4 py-3 hover:bg-muted/50 transition-colors group">
                      <Badge variant="outline" className="text-[16px] mb-1.5 border-dashed">
                        {r.category}
                      </Badge>
                      <p className=" font-medium leading-snug group-hover:text-primary transition-colors line-clamp-2">
                        {r.title}
                      </p>
                      <p className=" text-muted-foreground mt-1">{r.time}</p>
                    </div>
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">সর্বাধিক পঠিত</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {allNews.slice(0, 5).map((n, i) => (
                <div key={n.id}>
                  {i > 0 && <Separator />}
                  <Link href={`/news/${n.slug}`}>
                    <div className="px-4 py-3 hover:bg-muted/50 transition-colors group flex items-start gap-3">
                      <span className="text-lg font-bold text-primary/25 group-hover:text-primary/50 transition-colors w-6 text-center shrink-0 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className=" font-medium leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          {n.title}
                        </p>
                        <p className=" text-muted-foreground mt-0.5">{n.views} ভিউ</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
