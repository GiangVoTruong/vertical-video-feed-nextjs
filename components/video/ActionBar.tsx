'use client'

import { useState } from 'react'

interface ActionBarProps {
  initialLikes: number
}

function formatCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`
  if (count >= 1_000) return `${count / 1_000}`
  return count.toString()
}

export default function ActionBar({ initialLikes }: ActionBarProps) {
  const [liked, setLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(initialLikes)

  const toggleLike = () => {
    setLiked((prev) => !prev)
    setLikesCount((prev) => (liked ? prev - 1 : prev + 1))
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <button
        type="button"
        onClick={toggleLike}
        className="flex flex-col items-center gap-1 transition-transform active:scale-90"
        aria-label={liked ? 'Bỏ thích' : 'Thích'}
      >
        <span
          className={`flex size-12 items-center justify-center rounded-full bg-black/30 backdrop-blur-sm transition-colors ${
            liked ? 'text-red-500' : 'text-white'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={liked ? 0 : 2}
            className="size-7"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
        <span className={`text-xs font-semibold ${liked ? 'text-red-400' : 'text-white'}`}>
          {formatCount(likesCount)}
        </span>
      </button>

      <button
        type="button"
        className="flex flex-col items-center gap-1 transition-transform active:scale-90"
        aria-label="Bình luận"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-6">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
          </svg>
        </span>
        <span className="text-xs font-semibold text-white">128</span>
      </button>

      <button
        type="button"
        className="flex flex-col items-center gap-1 transition-transform active:scale-90"
        aria-label="Chia sẻ"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-6">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
          </svg>
        </span>
        <span className="text-xs font-semibold text-white">Chia sẻ</span>
      </button>
    </div>
  )
}
