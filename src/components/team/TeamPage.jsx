import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import "./TeamPage.css";

const teamMembers = [
  {
    id: 1,
    name: "Robert Williams",
    role: "Web Developer",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    name: "Robert Williams",
    role: "Web Developer",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    name: "Robert Williams",
    role: "Web Developer",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    isActive: true,
  },
];

const TeamPage = () => {
  return (
    <section className="team-section">
      <div className="team-header">
        <h1 className="expert-watermark">EXPERT</h1>
        <h2 className="team-title">Meet Our Team</h2>
      </div>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className={`team-card ${member.isActive ? "active" : ""}`}
          >
            <div className="card-inner">
              <div className="card-front">
                <div className="image-box">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="info-box">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>

              {/* Hover State: Yellow Bio + Socials */}
              <div className="card-back">
                <h3>{member.name}</h3>
                <p className="back-role">{member.role}</p>
                <p className="bio-text">{member.bio}</p>
                <div className="social-links">
                  <Facebook size={16} />
                  <Twitter size={16} />
                  <Linkedin size={16} />
                  <Instagram size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamPage;
