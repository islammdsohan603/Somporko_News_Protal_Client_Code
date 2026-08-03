import Link from "next/link";
import { reporters } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, MessageCircle, Users } from "lucide-react";
const randomReporters = [...reporters].sort(() => Math.random() - 0.5);

export default function ReportersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-6">আমাদের রিপোর্টার</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {randomReporters.map((r) => (
          <Card key={r.slug} className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="size-14 ring-2 ring-primary/10 ring-offset-2 ring-offset-background">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                    {r.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="font-semibold truncate">{r.name}</p>
                  <p className="text-xs text-primary">{r.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{r.bio}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  {[Globe, MessageCircle, Users].map((Icon, i) => (
                    <Button key={i} variant="ghost" size="icon-xs" className="text-muted-foreground">
                      <Icon className="size-3.5" />
                    </Button>
                  ))}
                </div>
                <Button variant="ghost" size="sm" nativeButton={false} render={<Link href={`/reporters/${r.slug}`} />}>
                  প্রোফাইল <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
