import FeaturedReporters from "@/components/FeaturedReporters";
import LatestNews from "@/components/LatestNews";
import PollsSection from "@/components/PollsSection";
import PopularNews from "@/components/PopularNews";
import MoreNews from "@/components/MoreNews";
import GalleryPreview from "@/components/GalleryPreview";
import BreakingTicker from "@/components/BreakingTicker";
import EditorPicks from "@/components/EditorPicks";
import OpinionSection from "@/components/OpinionSection";
import TrendingTopics from "@/components/TrendingTopics";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto p-4 py-0">
      <BreakingTicker />
      <TrendingTopics />
      <FeaturedReporters />
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
        <div className="lg:col-span-2">
          <LatestNews />
        </div>
        <div className="lg:col-span-2">
          <EditorPicks />
        </div>
        <div className="lg:col-span-2">
          <PopularNews />
        </div>
      </div>
      
      <PollsSection />
      <div className="">
        <MoreNews />
      </div>
      <OpinionSection />
      <GalleryPreview />
    </div>
  );
}
