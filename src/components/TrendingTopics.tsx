import { trendingTopics } from '@/lib/data';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp } from 'lucide-react';

export default function TrendingTopics() {
  return (
    <section className="mb-10">
      <Card>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="size-5 text-primary" />
              <CardTitle className="text-base">ট্রেন্ডিং বিষয়</CardTitle>
            </div>
            {trendingTopics.map(topic => (
              <Link
                key={topic.tag}
                href={`/search?query=${encodeURIComponent(topic.tag)}`}
              >
                <Badge
                  variant="secondary"
                  className=" py-1.5 px-3 cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {topic.tag}
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
