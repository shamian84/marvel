import React from "react";
import "./BlogSection.css";

const blogs = [
  {
    title: "GALLERY IMAGE POST",
    date: "25 July 2016",
    image:
      "https://img.freepik.com/premium-photo/shot-man-using-his-mobile-phone-while-taking-selfies-snow-created-with-generative-ai_762026-34179.jpg",
    meta: "Atmem Dogo Tootenment",
    type: "gallery",
  },
  {
    title: "SINGLE IMAGE POST",
    date: "23 July 2016",
    image:
      "https://img.freepik.com/premium-photo/shot-man-using-his-mobile-phone-while-taking-selfies-snow-created-with-generative-ai_762026-34179.jpg",
    meta: "Алоно Lego comm",
    type: "image",
  },
  {
    title: "VIDEO POST",
    date: "25 July 2016",
    image:
      "https://img.freepik.com/premium-photo/shot-man-using-his-mobile-phone-while-taking-selfies-snow-created-with-generative-ai_762026-34179.jpg",
    meta: "fly Aomm commen",
    type: "video",
  },
  {
    title: "GALLERY IMAGE POST",
    date: "21 July 2016",
    image:
      "https://img.freepik.com/premium-photo/shot-man-using-his-mobile-phone-while-taking-selfies-snow-created-with-generative-ai_762026-34179.jpg",
    meta: "Lorem ipsum dolor",
    type: "gallery",
  },
];

function BlogSection() {
  return (
    <section className="blog-section">
      <div className="section-header">
        <h1 className="watermark">NEWS</h1>
        <h2 className="section-title">Recent Blog Post</h2>
      </div>

      <div className="blog-container">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>
            <div className="blog-thumb">
              <img src={blog.image} alt={blog.title} />

              {/* Date capsule positioned over the image */}
              <div className="blog-date-badge">{blog.date}</div>

              {blog.type === "video" && (
                <div className="play-overlay">
                  <div className="play-icon">▶</div>
                </div>
              )}
            </div>

            <div className="blog-info">
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-meta">By Admin .In Logo .1comment</p>
              <p className="blog-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="button-wrapper">
                <button className="btn-read-more">Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BlogSection;
