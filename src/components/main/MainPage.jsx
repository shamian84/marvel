import React from "react";
import "./MainPage.css";

const MainPage = () => {
  return (
    <section className="hero-container">
      <div className="circle circle-top-right"></div>

      <div className="hero-content">
        <div className="hero-text-side">
          <div className="title-wrapper">
            <div className="circle-small-accent"></div>
            <h1 className="hero-title">
              CREATIVE <br />
              <span className="text-dark">AND PROFESSIONAL</span>
            </h1>
          </div>

          <p className="hero-description">
            Use by you or one client, in a single end product which end users
            are not charged for. Use by you client in a single end product which
            end users are not charged for.
          </p>

          <button className="contact-btn">Contact Us</button>

          <div className="pagination">
            <span className="dot"></span>
            <span className="dot active"></span>
            <span className="dot"></span>
          </div>
        </div>

        <div className="hero-image-side">
          <div className="circle circle-bottom-center"></div>
          <img
            src="https://thumbs.dreamstime.com/blog/2015/02/10-portrait-photographers-who-will-impress-you-3805-image49364975.jpg"
            alt="Professional double exposure"
            className="main-image"
          />
        </div>
      </div>
    </section>
  );
};

export default MainPage;
