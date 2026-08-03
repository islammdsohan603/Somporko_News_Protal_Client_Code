"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { allNews, trendingTopics } from "@/lib/data";
import { ChevronDown } from "lucide-react";

type TagItem = { tag: string; count: number; trendingIndex?: number };

export default function TagsIndexPage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"trending" | "count" | "alpha">("trending");
  const [minCount, setMinCount] = useState(0);

  const tags: TagItem[] = useMemo(() => {
    const map = new Map<string, number>();
    for (const n of allNews) {
      if (!n.tags) continue;
      for (const t of n.tags) map.set(t, (map.get(t) || 0) + 1);
    }
    const arr: TagItem[] = Array.from(map.entries()).map(([tag, count]) => ({ tag, count }));
    // attach trending index if exists
    for (const tt of trendingTopics) {
      const idx = arr.findIndex((a) => a.tag === tt.tag);
      if (idx >= 0) arr[idx].trendingIndex = arr.length - idx; // placeholder ranking
    }
    return arr;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim();
    let res = tags.filter((t) => t.count >= minCount && (!q || t.tag.includes(q)));
    if (sort === "alpha") res = res.sort((a, b) => a.tag.localeCompare(b.tag));
    if (sort === "count") res = res.sort((a, b) => b.count - a.count);
    if (sort === "trending") res = res.sort((a, b) => (a.trendingIndex ?? 999) - (b.trendingIndex ?? 999));
    return res;
  }, [tags, query, sort, minCount]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-bold mb-4">ট্রেন্ডিং ট্যাগসমূহ</h1>

      <div className="flex gap-3 mb-4 items-center">
        <div className="w-72">
          <Input placeholder="ট্যাগ খুঁজুন" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        <div className="flex items-center gap-2">
          <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="rounded border px-2 py-1">
            <option value="trending">Trending</option>
            <option value="count">Count</option>
            <option value="alpha">A–Z</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Input type="number" className="w-28" placeholder="min count" value={String(minCount)} onChange={(e) => setMinCount(Number(e.target.value || 0))} />
        </div>

        <Button onClick={() => { setQuery(""); setSort("trending"); setMinCount(0); }} variant="ghost">রিসেট</Button>
      </div>

      <Card>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filtered.map((t) => (
              <Link key={t.tag} href={`/tags/${encodeURIComponent(t.tag)}`} className="block p-3 rounded-lg border hover:shadow-sm transition-colors">
                <div className="flex items-center justify-between">
                  <div className="text-lg">{t.tag}</div>
                  <div className="flex items-center gap-2">
                    {t.trendingIndex ? <Badge variant="destructive">#{t.trendingIndex}</Badge> : <Badge variant="secondary">{t.count}</Badge>}
                    <ChevronDown className="size-4 text-muted-foreground" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
