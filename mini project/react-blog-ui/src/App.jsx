
import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import BlogCard from "./components/BlogCard";
import BlogDetails from "./components/BlogDetails";
import Footer from "./components/Footer";

import posts from "./data/posts.json";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    "All",
    "Technology",
    "Design",
    "Programming"
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header />

      {selectedPost ? (
        <BlogDetails
          post={selectedPost}
          onBack={() => setSelectedPost(null)}
        />
      ) : (
        <>
          <section className="hero" id="home">
            <h1>Our Blog</h1>
            <p>Explore amazing articles, ideas and tutorials!</p>
            <div className="hero-decoration">─── ♥ ───</div>
          </section>

          <section className="search-section">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          </section>

          <section className="category-section">
            <h2>Explore Categories</h2>
            <Filter
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </section>

          <section className="blog-section">
            <h2>Latest Articles</h2>

            <p className="result-count">
              Showing {filteredPosts.length} articles
            </p>

            <div className="blog-grid">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    onReadMore={setSelectedPost}
                  />
                ))
              ) : (
                <p className="no-results">
                  No blogs found. Try another search!
                </p>
              )}
            </div>
          </section>
        </>
      )}

      <Footer />
    </>
  );
}

export default App;
