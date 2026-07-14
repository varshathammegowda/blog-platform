import Navbar from "../components/Navbar";
import BlogCard from "../components/BlogCard";
import "./Home.css";
function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Share Your Stories With The World</h1>

        <p>
          Create blogs, read inspiring articles, and connect with amazing
          writers.
        </p>

        <button>Explore Blogs</button>
      </div>
      <div className="blogs">
  <BlogCard />
  <BlogCard />
  <BlogCard />
</div>
    </>
  );
}

export default Home;