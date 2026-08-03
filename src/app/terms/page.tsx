import { Card, CardContent } from "@/components/ui/card";

export default function TermsPage() {
  const sections = [
    { title: "১. শর্তাবলী গ্রহণ", text: "এই ওয়েবসাইট অ্যাক্সেস করে, আপনি এই শর্তাবলী এবং সমস্ত প্রযোজ্য আইন ও বিধি দ্বারা আবদ্ধ হতে সম্মত হন।" },
    { title: "২. কন্টেন্টের মালিকানা", text: "সম্পর্ক.এনইটিতে প্রকাশিত সমস্ত কন্টেন্ট কপিরাইট দ্বারা সুরক্ষিত। আপনি আমাদের পূর্ব লিখিত অনুমতি ছাড়া আমাদের কন্টেন্ট পুনরুত্পাদন, বিতরণ বা পুনঃপ্রকাশ করতে পারবেন না।" },
    { title: "৩. ব্যবহারকারীর মন্তব্য", text: "আপনি আপনার পোস্ট করা কোনো মন্তব্যের জন্য দায়ী। আমরা আমাদের সম্প্রদায়ের নির্দেশিকা লঙ্ঘন করে এমন মন্তব্য মধ্যস্থতা এবং অপসারণের অধিকার সংরক্ষণ করি।" },
    { title: "৪. দাবিত্যাগ", text: "সম্পর্ক.এনইটি সাধারণ উদ্দেশ্যে সংবাদ এবং তথ্য সরবরাহ করে। আমরা কোনো কন্টেন্টের যথার্থতা বা সম্পূর্ণতার গ্যারান্টি দিই না এবং এতে নির্ভর করার জন্য দায়ী নই।" },
    { title: "৫. শর্তাবলী পরিবর্তন", text: "আমরা যেকোনো সময় এই শর্তাবলী আপডেট করতে পারি। সাইটের ক্রমাগত ব্যবহার আপডেট হওয়া শর্তাবলী গ্রহণ করে।" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-2">শর্তাবলী</h1>
      <p className=" text-muted-foreground mb-6">সর্বশেষ হালনাগাদ: ২৯ জুন ২০২৬</p>
      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-bold mb-2">{s.title}</h2>
              <p className=" text-muted-foreground leading-relaxed">{s.text}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
