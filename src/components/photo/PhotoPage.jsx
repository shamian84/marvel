import React from "react";
import "./PhotoPage.css";
import { Share2, Search } from "lucide-react";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    title: "Fullwidth Slideshow",
  },
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    title: "Creative Workspace",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    title: "Portrait Concept",
  },
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    title: "Digital Art",
  },
  {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    title: "Adventure Shoot",
  },
  {
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    title: "Fashion Studio",
  },
  {
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04",
    title: "Minimal Lifestyle",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    title: "Photography Mood",
  },
];

export default function PhotoPage() {
  return (
    <section className="photo-section">
      <div className="container-wrapper">
        <div className="photo-grid">
          {photos.map((item, index) => (
            <div className="photo-card" key={index}>
              <img src={item.src} alt={item.title} className="base-img" />

              <div className="photo-overlay-bar">
                <span className="photo-title-text">{item.title}</span>

                <div className="action-icons-right">
                  <div className="icon-btn">
                    <Share2 size={14} />
                  </div>
                  <div className="icon-btn">
                    <Search size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
