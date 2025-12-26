import React from "react";
import { Star, Globe, Lock } from "lucide-react";
import "./AboutPage.css";

export default function AboutPage() {
  return (
    <section className="about-section">
      <div className="content-container">
        {/* HEADER - Perfectly Centered */}
        <header className="about-header">
          <div className="watermark-group">
            <span className="bg-watermark">ABOUT</span>
            <h2 className="header-title">This is the one page polo</h2>
          </div>
          <p className="header-desc">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>
          <div className="button-group">
            <button className="btn-box dark">More Info</button>
            <button className="btn-box dark yellow-txt">Join Experience</button>
          </div>
        </header>

        {/* FEATURE CARDS - Arc is now a child of this container */}
        <div className="cards-relative-wrapper">
          <div className="bg-donut-arc"></div>

          <div className="cards-grid">
            <div className="feature-card black-card">
              <Star className="icon-yellow" size={44} />
              <h3>Responsive Design</h3>
            </div>
            <div className="feature-card black-card">
              <Globe className="icon-yellow" size={44} />
              <h3>Awesome Features</h3>
            </div>
            <div className="feature-card yellow-card">
              <Lock size={44} />
              <h3>Powerful Security</h3>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
            </div>
          </div>
        </div>

        {/* STATS SECTION - Centered Line */}
        <div className="stats-container">
          <h4 className="stats-headline">
            Here're some impressive numbers about us
          </h4>
          <div className="stats-flex-row">
            <div className="stat-item">
              <span className="number">4369</span>
              <span className="label">Project completed</span>
            </div>
            <div className="stat-item">
              <span className="number">2406</span>
              <span className="label">On Going Project</span>
            </div>
            <div className="stat-item">
              <span className="number">3978 +</span>
              <span className="label">Happy Client</span>
            </div>
            <div className="stat-item">
              <span className="number">57 %</span>
              <span className="label">Positive Feedback</span>
            </div>

            <img
              src="https://tse4.mm.bing.net/th/id/OIP.AT3e7mylaTeeQpwJNy1UWgHaDl?pid=Api&P=0&h=220"
              alt="tablet mockup"
              className="tablet-side-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
