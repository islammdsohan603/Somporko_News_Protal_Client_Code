import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function AboutPage() {
  const stats = [
    { value: '৫০+', label: 'রিপোর্টার' },
    { value: '১২k+', label: 'নিবন্ধ' },
    { value: '৫M+', label: 'মাসিক পাঠক' },
    { value: '১৫', label: 'পুরস্কার' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl font-bold mb-6">আমাদের সম্পর্কে</h1>

      <Card className="mb-8">
        <CardContent className="p-6 sm:p-8 space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            সম্পর্ক.এনইটি একটি পেশাদার নিউজ এবং ব্লগ প্ল্যাটফর্ম যা সঠিক,
            সময়োপযোগী এবং প্রভাবশালী সাংবাদিকতা প্রদানের জন্য নিবেদিত। আমাদের
            অভিজ্ঞ রিপোর্টার এবং সম্পাদকদের দল ঘড়ির কাঁটার মতো কাজ করে আপনাকে
            সবচেয়ে গুরুত্বপূর্ণ গল্পগুলি উপস্থাপন করতে।
          </p>
          <p className="text-muted-foreground leading-relaxed">
            আমরা বিশ্বাস করি স্বাধীন সাংবাদিকতার ক্ষমতা তথ্য প্রদান, অনুপ্রাণিত
            করা এবং ইতিবাচক পরিবর্তন আনার। আমাদের কভারেজ রাজনীতি, ব্যবসা,
            প্রযুক্তি, খেলাধুলা, বিনোদন, স্বাস্থ্য এবং পরিবেশগত বিষয়গুলি
            বিস্তৃত — সবসময় সত্য ও অখণ্ডতার প্রতি অঙ্গীকার নিয়ে।
          </p>
          <p className="text-muted-foreground leading-relaxed">
            ২০২০ সালে প্রতিষ্ঠিত, সম্পর্ক.এনইটি অঞ্চলের সবচেয়ে বিশ্বস্ত সংবাদ
            উৎসগুলির মধ্যে একটি হয়ে উঠেছে, গভীর বিশ্লেষণ এবং এক্সক্লুসিভ
            রিপোর্টিংয়ের জন্য খ্যাতি সহ।
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(stat => (
          <Card key={stat.label} className="text-center">
            <CardContent className="p-6">
              <p className="text-3xl font-bold text-primary mb-1">
                {stat.value}
              </p>
              <p className=" text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
