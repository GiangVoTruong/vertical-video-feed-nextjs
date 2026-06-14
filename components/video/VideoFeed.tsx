"use client";

import type { VideoItem } from "@/types/video";
import VideoCard from "./VideoCard";

interface VideoFeedProps {
  videos: VideoItem[];
}

export default function VideoFeed({ videos }: VideoFeedProps) {
  return (
    <div className="video-feed h-dvh overflow-y-scroll scroll-smooth">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
