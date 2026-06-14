import MainNav from "@/components/navigation/MainNav";
import VideoFeed from "@/components/video/VideoFeed";
import { mockVideos } from "@/lib/mock-videos";

export default function Home() {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-black">
      <MainNav />
      <main className="relative flex-1 overflow-hidden">
        <VideoFeed videos={mockVideos} />
      </main>
    </div>
  );
}
