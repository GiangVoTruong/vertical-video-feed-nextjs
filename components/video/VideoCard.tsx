'use client'

import type { VideoItem } from '@/types/video'
import { useCallback, useEffect, useRef, useState } from 'react'
import ActionBar from './ActionBar'

interface VideoCardProps {
  video: VideoItem
}

export default function VideoCard({ video }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPauseIcon, setShowPauseIcon] = useState(false)

  const togglePlayPause = useCallback(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    if (videoElement.paused) {
      videoElement.play().catch(() => {})
    } else {
      videoElement.pause()
    }
  }, [])

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    videoElement.addEventListener('play', handlePlay)
    videoElement.addEventListener('pause', handlePause)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            videoElement.play().catch(() => {})
          } else {
            videoElement.pause()
          }
        })
      },
      { threshold: [0, 0.6, 1] },
    )

    intersectionObserver.observe(videoElement)

    return () => {
      videoElement.removeEventListener('play', handlePlay)
      videoElement.removeEventListener('pause', handlePause)
      intersectionObserver.disconnect()
    }
  }, [])

  const handleClick = () => {
    togglePlayPause()
    setShowPauseIcon(true)
    window.setTimeout(() => setShowPauseIcon(false), 600)
  }

  return (
    <section className="relative flex h-dvh w-full snap-start snap-always items-center justify-center bg-black">
      <div className="relative h-full w-full md:flex md:items-center md:justify-center">
        <div className="relative h-full w-full md:h-auto md:max-h-[calc(100dvh-2rem)] md:aspect-9/16 md:w-auto md:overflow-hidden md:rounded-2xl md:shadow-2xl md:shadow-black/50">
          <div
            className="relative h-full w-full cursor-pointer"
            onClick={handleClick}
            role="button"
            tabIndex={0}
            onKeyDown={(keyboardEvent) => {
              if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
                keyboardEvent.preventDefault()
                handleClick()
              }
            }}
            aria-label={isPlaying ? 'Tạm dừng video' : 'Phát video'}
          >
            <video
              ref={videoRef}
              src={video.videoUrl}
              className="h-full w-full object-cover"
              loop
              muted
              playsInline
              preload="metadata"
            />

            <div
              className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                showPauseIcon ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="flex size-20 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" fill="white" className="size-10">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="white" className="size-10 ml-1">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-black/70 to-transparent" />
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 pb-20 md:pb-6">
            <p className="mb-1 text-base font-bold text-white drop-shadow-md">
              @{video.authorName.replace(/\s+/g, '').toLowerCase()}
            </p>
            <p className="line-clamp-2 text-sm text-white/90 drop-shadow-md">{video.description}</p>
          </div>

          <div className="pointer-events-auto absolute right-3 bottom-24 z-20 md:bottom-8">
            <ActionBar initialLikes={video.likesCount} />
          </div>
        </div>
      </div>
    </section>
  )
}
