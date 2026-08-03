import Link from "next/link";
import { allNews } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

type Props = { params: { tag: string } };

export function generateStaticParams(): { tag: string }[] {
  const set = new Set<string>();
  for (const n of allNews) {
    if (!n.tags) continue;
    for (const t of n.tags) set.add(t);
  }
  // return raw tag values; links use `encodeURIComponent` when building URLs
  return Array.from(set).map((tag) => ({ tag }));
}

export default function TagPage({ params }: Props) {
  const tag = decodeURIComponent(params.tag);
  const related = allNews.filter((n) => n.tags && n.tags.includes(tag));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-bold mb-4">ট্যাগ: {tag}</h1>

      <Card>
        <CardContent>
          <div className="flex flex-col gap-3">
            {related.length === 0 && <div className="text-muted-foreground">কোনো খবর পাওয়া যায়নি।</div>}
            {related.map((n) => (
              <Link key={n.id} href={`/news/${n.slug}`} className="block p-3 rounded border hover:bg-muted transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{n.title}</div>
                    <div className="text-sm text-muted-foreground">{n.excerpt}</div>
                  </div>
                  <div className="text-sm text-muted-foreground">{n.date}</div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
