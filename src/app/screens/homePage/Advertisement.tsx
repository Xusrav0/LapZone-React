import React from "react";

export default function Advertisement() {
  return (
    <div className="ads-store-frame">
      <video
        className="ads-video"
        autoPlay={true}
        loop
        muted
        playsInline
        data-video-media=""
      >
        <source type="video/mp4" src="video/MacBook_Pro_ad.mp4" />
      </video>
    </div>
  );
}
