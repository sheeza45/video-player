"use client";

import { useRef, useState } from "react";

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  return (
    <div className="bg-white shadow rounded p-4">
      <video
        ref={videoRef}
        className="w-full rounded"
        controls={false}
      >
        <source src="/sample.mp4" type="video/mp4" />
        Your browser does not support video.
      </video>

      <div className="flex items-center justify-center gap-4 mt-4">
        <button
          onClick={togglePlay}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
