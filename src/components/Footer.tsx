import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerPages = [
  { label: "হোম", href: "/" },
  { label: "ক্যাটাগরি", href: "/category" },
  { label: "রিপোর্টার", href: "/reporters" },
  { label: "গ্যালারি", href: "/gallery" },
  { label: "যোগাযোগ", href: "/contact" },
];

const footerLegal = [
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "গোপনীয়তা নীতি", href: "/privacy" },
  { label: "শর্তাবলী", href: "/terms" },
  { label: "বিজ্ঞাপন", href: "/ads" },
];

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div>
              <span className="text-xl font-bold text-primary">সম্পর্ক</span>
            </div>
            <p className=" text-muted-foreground leading-relaxed max-w-md">
              পেশাদার নিউজ ও ব্লগ প্ল্যাটফর্ম যা মানসম্পন্ন সাংবাদিকতা এবং রিপোর্টার-প্রথম গল্প বলার জন্য নিবেদিত।
            </p>
            <div className="flex gap-2">
              {["f", "t", "in", "yt"].map((s) => (
                <Button
                  key={s}
                  variant="outline"
                  size="icon"
                  className="size-8 rounded-full  font-bold"
                >
                  <a href="#">{s.toUpperCase()}</a>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold  mb-3">পৃষ্ঠাসমূহ</h4>
            <ul className="space-y-2">
              {footerPages.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className=" text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold  mb-3">আইনি</h4>
            <ul className="space-y-2">
              {footerLegal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className=" text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className=" text-muted-foreground">
            © ২০২৬ সম্পর্ক — সর্বস্বত্ব সংরক্ষিত।
          </p>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Input
              type="email"
              placeholder="ইমেইল দিন"
              className="h-9 w-full sm:w-48 "
            />
            <Button size="sm" className="shrink-0">
              যান
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
