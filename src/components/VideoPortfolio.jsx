
import { useState } from "react";
import { Play, X, ArrowUpRight } from "lucide-react";
import "./VideoPortfolio.css";

const categories = [
  "All Work",
  "Health & Wellness",
  "Salon & Beauty",
  "Gym & Fitness",
  "Restaurant & Food",
  "Real Estate & Property",
  "Podcast",
  "Events",
];

const projects = [
  {
    id: 1,
    title: "Event Promotion",
    category: "Events",
    video: "/assets/videos/events.mp4",
  },
  {
    id: 2,
    title: "Fitness Campaign 01",
    category: "Gym & Fitness",
    video: "/assets/videos/gym-01.mp4",
  },
  {
    id: 3,
    title: "Fitness Campaign 02",
    category: "Gym & Fitness",
    video: "/assets/videos/gym-02.mp4",
  },
  {
    id: 4,
    title: "Fitness Campaign 03",
    category: "Gym & Fitness",
    video: "/assets/videos/gym-03.mp4",
  },
  {
    id: 5,
    title: "Wellness Promotion 01",
    category: "Health & Wellness",
    video: "/assets/videos/health-01.mp4",
  },
  {
    id: 6,
    title: "Wellness Promotion 02",
    category: "Health & Wellness",
    video: "/assets/videos/health-02.mp4",
  },
  {
    id: 7,
    title: "Wellness Promotion 03",
    category: "Health & Wellness",
    video: "/assets/videos/health-03.mp4",
  },
  {
    id: 8,
    title: "Podcast Production 01",
    category: "Podcast",
    video: "/assets/videos/podcast-01.mp4",
  },
  {
    id: 9,
    title: "Podcast Production 02",
    category: "Podcast",
    video: "/assets/videos/podcast-02.mp4",
  },
  {
    id: 10,
    title: "Podcast Production 03",
    category: "Podcast",
    video: "/assets/videos/podcast-03.mp4",
  },
  {
    id: 11,
    title: "Property Showcase 01",
    category: "Real Estate & Property",
    video: "/assets/videos/realestate-01.mp4",
  },
  {
    id: 12,
    title: "Property Showcase 02",
    category: "Real Estate & Property",
    video: "/assets/videos/realestate-02.mp4",
  },
  {
    id: 13,
    title: "Property Showcase 03",
    category: "Real Estate & Property",
    video: "/assets/videos/realestate-03.mp4",
  },
  {
    id: 14,
    title: "Food Promotion 01",
    category: "Restaurant & Food",
    video: "/assets/videos/restaurant-01.mp4",
  },
  {
    id: 15,
    title: "Food Promotion 02",
    category: "Restaurant & Food",
    video: "/assets/videos/restaurant-02.mp4",
  },
  {
    id: 16,
    title: "Food Promotion 03",
    category: "Restaurant & Food",
    video: "/assets/videos/restaurant-03.mp4",
  },
  {
    id: 17,
    title: "Food Promotion 04",
    category: "Restaurant & Food",
    video: "/assets/videos/restaurant-04.mp4",
  },
  {
    id: 18,
    title: "Beauty Campaign 01",
    category: "Salon & Beauty",
    video: "/assets/videos/salon-01.mp4",
  },
  {
    id: 19,
    title: "Beauty Campaign 02",
    category: "Salon & Beauty",
    video: "/assets/videos/salon-02.mp4",
  },
  {
    id: 20,
    title: "Beauty Campaign 03",
    category: "Salon & Beauty",
    video: "/assets/videos/salon-03.mp4",
  },
];

function VideoPortfolio() {
  const [activeCategory, setActiveCategory] = useState("All Work");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const filteredProjects =
    activeCategory === "All Work"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="video-portfolio" id="work">
      <div className="container">

        <div className="portfolio-heading">
          <span className="section-tag">OUR CREATIVE WORK</span>

          <h2>
            VIDEOS THAT <span>MAKE AN IMPACT.</span>
          </h2>

          <p>
            From brand promotions to creative storytelling,
            explore the videos that bring ideas to life.
          </p>
        </div>

        <div className="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="row g-4 portfolio-grid">
          {filteredProjects.map((project) => (
            <div
              className="col-lg-4 col-md-6"
              key={project.id}
            >
              <div
                className="video-card"
                onClick={() => setSelectedVideo(project)}
              >
                <div className="video-thumbnail">
                  <video
                    src={project.video}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="card-preview"
                  />

                  <div className="video-overlay">
                    <button
                      className="video-play-btn"
                      aria-label={`Play ${project.title}`}
                    >
                      <Play fill="currentColor" size={22} />
                    </button>
                  </div>

                  <span className="video-category">
                    {project.category}
                  </span>
                </div>

                <div className="video-card-info">
                  <h3>{project.title}</h3>
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="no-videos">
            No videos available in this category.
          </p>
        )}

      </div>

      {selectedVideo && (
        <div
          className="video-modal"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            className="modal-close"
            onClick={() => setSelectedVideo(null)}
            aria-label="Close video"
          >
            <X size={28} />
          </button>

          <div
            className="modal-video-container"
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

export default VideoPortfolio;
