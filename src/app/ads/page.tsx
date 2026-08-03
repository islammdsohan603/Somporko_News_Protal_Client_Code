import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Monitor, FileText, Video, Mail, CheckCircle2 } from "lucide-react";

export default function AdsPage() {
  const adTypes = [
    { icon: Monitor, title: "ডিসপ্লে বিজ্ঞাপন", desc: "ব্যানার, সাইডবার এবং ইন্টারস্টিশিয়াল প্লেসমেন্ট।" },
    { icon: FileText, title: "স্পনসরড কন্টেন্ট", desc: "আমাদের সম্পাদকীয় দল দ্বারা লেখা নেটিভ নিবন্ধ।" },
    { icon: Video, title: "ভিডিও বিজ্ঞাপন", desc: "প্রি-রোল এবং মিড-রোল ভিডিও বিজ্ঞাপন।" },
    { icon: Mail, title: "নিউজলেটার স্পনসরশিপ", desc: "সরাসরি তাদের ইনবক্সে আমাদের সাবস্ক্রাইবারদের কাছে পৌঁছান।" },
  ];

  const reasons = [
    "৫M+ মাসিক পাঠক",
    "লক্ষ্যযুক্ত শ্রোতা বিভাজন",
    "স্বচ্ছ প্রতিবেদন ও বিশ্লেষণ",
    "নিবেদিত অ্যাকাউন্ট ব্যবস্থাপনা",
    "নমনীয় ক্যাম্পেইন বিকল্প",
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-6">আমাদের সাথে বিজ্ঞাপন দিন</h1>

      <Card className="mb-6">
        <CardContent className="p-6 sm:p-8">
          <p className="text-muted-foreground leading-relaxed mb-6">
            আমাদের ডিজিটাল প্ল্যাটফর্ম জুড়ে লক্ষ লক্ষ ব্যস্ত পাঠকের কাছে পৌঁছান। সম্পর্ক.এনইটি আপনার ব্র্যান্ডের লক্ষ্যগুলির সাথে সামঞ্জস্যপূর্ণ বিভিন্ন বিজ্ঞাপনের বিকল্প সরবরাহ করে।
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {adTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div key={type.title} className="flex items-start gap-3 p-4 rounded-lg border bg-card hover:border-primary/20 transition-colors">
                  <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold ">{type.title}</p>
                    <p className=" text-muted-foreground mt-0.5">{type.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <Separator className="my-6" />

          <div>
            <h3 className="font-bold mb-3">কেন আমাদের সাথে বিজ্ঞাপন দেবেন?</h3>
            <ul className="space-y-2">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-2  text-muted-foreground">
                  <CheckCircle2 className="size-4 text-primary shrink-0" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h2 className="font-bold mb-2">বিজ্ঞাপনের অনুসন্ধানের জন্য</h2>
          <p className=" text-muted-foreground">ইমেইল: <span className="text-primary">ads@somporko.net</span></p>
          <p className=" text-muted-foreground">ফোন: +৮৮০ ২ ১২৩৪ ৫৬৭৮ (এক্সট. ২০৫)</p>
        </CardContent>
      </Card>
    </div>
  );
}
