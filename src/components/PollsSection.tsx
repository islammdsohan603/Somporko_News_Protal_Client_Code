"use client";

import { polls } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { BarChart3 } from "lucide-react";

export default function PollsSection() {
  return (
    <section className="mb-10">
      <div className="flex items-center gap-2 mb-5">
        <BarChart3 className="size-5 text-primary" />
        <h2 className="text-xl font-bold">অনলাইন পোল</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {polls.slice(0, 3).map((poll) => (
          <Card key={poll.id} className="group transition-all duration-300 hover:shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2 mb-1">
                <span className="size-6 rounded-md bg-primary/10 flex items-center justify-center  font-bold text-primary">
                  {String(poll.id).padStart(2, "0")}
                </span>
                <span className=" text-muted-foreground">পোল {String(poll.id).padStart(2, "0")}</span>
              </div>
              <CardTitle className=" leading-relaxed font-medium">
                {poll.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between ">
                  <span className="text-muted-foreground">হ্যাঁ</span>
                  <span className="font-semibold">{poll.yesPercent}%</span>
                </div>
                <Progress value={poll.yesPercent} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between ">
                  <span className="text-muted-foreground">না</span>
                  <span className="font-semibold">{poll.noPercent}%</span>
                </div>
                <Progress value={poll.noPercent} className="h-2 [&>div]:bg-muted-foreground/40" />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className=" text-muted-foreground">{poll.votes} ভোট</span>
                <Button size="xs">ভোট দিন</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
