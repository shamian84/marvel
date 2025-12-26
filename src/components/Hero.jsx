import AboutPage from "./about/AboutPage";
import BlogSection from "./blog/BlogPage";
import MainPage from "./main/MainPage";
import Navbar from "./Navbar/Navbar";
import PhotoPage from "./photo/PhotoPage";
import ServicePage from "./service/ServicePage";
import TeamPage from "./team/TeamPage";

const Hero = () => {
  return (
    <>
      <MainPage />
      <Navbar />
      <AboutPage />
      <PhotoPage />
      <ServicePage />
      <TeamPage />
      <BlogSection />
    </>
  );
};

export default Hero;
