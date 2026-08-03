import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPage() {
  const sections = [
    { title: "১. আমরা কী তথ্য সংগ্রহ করি", text: "আমরা আপনার সরাসরি প্রদত্ত তথ্য সংগ্রহ করি, যেমন আপনার নাম, ইমেইল ঠিকানা এবং আপনার পাঠানো বার্তা। আমরা কুকিজ এবং বিশ্লেষণী সরঞ্জামের মাধ্যমে ব্যবহারের ডেটাও সংগ্রহ করি।" },
    { title: "২. আমরা কীভাবে আপনার তথ্য ব্যবহার করি", text: "আমরা আপনার তথ্য ব্যবহার করি আমাদের পরিষেবা প্রদান করতে, অনুসন্ধানের উত্তর দিতে, নিউজলেটার পাঠাতে (আপনার সম্মতিতে) এবং আমাদের ওয়েবসাইটের অভিজ্ঞতা উন্নত করতে।" },
    { title: "৩. কুকিজ", text: "আমরা আপনার ব্রাউজিং অভিজ্ঞতা বাড়াতে এবং সাইটের ট্রাফিক বিশ্লেষণ করতে কুকিজ ব্যবহার করি। আপনি আপনার ব্রাউজারে কুকিজ সেটিংস নিয়ন্ত্রণ করতে পারেন।" },
    { title: "৪. ডেটা নিরাপত্তা", text: "আমরা আপনার ডেটা অননুমোদিত অ্যাক্সেস, পরিবর্তন বা প্রকাশ থেকে রক্ষা করতে শিল্প-মানের নিরাপত্তা ব্যবস্থা প্রয়োগ করি।" },
    { title: "৫. যোগাযোগ", text: "গোপনীয়তা সম্পর্কিত প্রশ্নের জন্য, অনুগ্রহ করে আমাদের ইমেইল করুন privacy@somporko.net।" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-2">গোপনীয়তা নীতি</h1>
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
