import React from "react";
import { Settings, Camera, Calendar, Bell } from "lucide-react";
import "./ServicePage.css";

const ServicePage = () => {
  const services = [
    { icon: <Settings size={28} />, title: "Excellent Features" },
    { icon: <Camera size={28} />, title: "Simple & Clean" },
    { icon: <Calendar size={28} />, title: "Parallax Effect" },
    { icon: <Bell size={28} />, title: "24/7 Support" },
  ];

  return (
    <section className="service-section">
      <div className="service-container">
        <div className="service-visual">
          <div className="image-ratio-wrapper">
            <img
              src="https://m10uniforms.com/wp-content/uploads/2023/11/Uniforms-and-Corporate-Culture.jpg"
              alt="Team"
              className="service-img"
            />
            <div className="quarter-arc-overlay"></div>
          </div>
        </div>

        <div className="service-content">
          <div className="header-stack">
            <span className="bg-watermark">SERVICE</span>
            <h2 className="fg-title">Clean Idea and unique Design</h2>
          </div>

          <div className="service-grid">
            {services.map((item, index) => (
              <div key={index} className="grid-cell">
                <div className="icon-wrap">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>Lorem Ipsum Dolor sit amet menerstur adipisicing</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicePage;
