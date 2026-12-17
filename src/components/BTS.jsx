
import { useState } from "react";
import { Play, X, ArrowUpRight } from "lucide-react";
import "./BTS.css";

const btsVideos = [
  {
    id: 1,
    title: "Behind The Camera",
    category: "Behind The Scenes",
    video: "/assets/videos/bts-01.mp4",
  },
  {
    id: 2,
    title: "Creative Production",
    category: "Production",
    video: "/assets/videos/bts-02.mp4",
  },
  
];

function BTS() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="bts-section" id="bts">
      <div className="container">

        <div className="bts-heading">
          <div>
            <span className="section-tag">BEHIND THE SCENES</span>

            <h2>
              THE MAGIC <span>BEHIND THE FRAME.</span>
            </h2>
          </div>

          <p>
            From creative planning to the final shot,
            explore the moments behind our production process.
          </p>
        </div>

        <div className="row g-4">
          {btsVideos.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id}>
              <div
                className="bts-video-card"
                onClick={() => setSelectedVideo(item)}
              >
                <div className="bts-video-wrapper">

                  <video
                    src={item.video}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                  />

                  <div className="bts-video-overlay">
                    <button
                      className="bts-play-btn"
                      aria-label={`Play ${item.title}`}
                    >
                      <Play fill="currentColor" size={22} />
                    </button>

                    <span>{item.category}</span>
                  </div>

                </div>

                <div className="bts-video-info">
                  <h3>{item.title}</h3>
                  <ArrowUpRight size={21} />
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {selectedVideo && (
        <div
          className="bts-video-modal"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            className="bts-close"
            onClick={() => setSelectedVideo(null)}
            aria-label="Close video"
          >
            <X size={28} />
          </button>

          <div
            className="bts-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={selectedVideo.video}
              controls
              autoPlay
              playsInline
            />

            <h3>{selectedVideo.title}</h3>
          </div>
        </div>
      )}
    </section>
  );
}

export default BTS;
