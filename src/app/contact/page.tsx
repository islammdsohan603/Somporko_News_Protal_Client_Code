import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-6">যোগাযোগ</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-3">
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">পূর্ণ নাম</Label>
                <Input id="name" placeholder="আপনার নাম" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">ইমেইল ঠিকানা</Label>
                <Input id="email" type="email" placeholder="example@email.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">বিষয়</Label>
              <Input id="subject" placeholder="বিষয় লিখুন" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">বার্তা</Label>
              <Textarea id="message" rows={5} placeholder="আপনার বার্তা লিখুন..." />
            </div>
            <Button className="w-full sm:w-auto">বার্তা পাঠান</Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">যোগাযোগের তথ্য</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { icon: MapPin, text: "১২৩ নিউজ টাওয়ার, ঢাকা ১২১২, বাংলাদেশ" },
              { icon: Phone, text: "+৮৮০ ২ ১২৩৪ ৫৬৭৮" },
              { icon: Mail, text: "info@somporko.net" },
              { icon: Clock, text: "সোম–শুক্র: সকাল ৮:০০ – রাত ১০:০০" },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-start gap-3">
                <Icon className="size-4 text-primary mt-0.5 shrink-0" />
                <p className=" text-muted-foreground">{text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
