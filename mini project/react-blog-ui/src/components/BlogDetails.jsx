
function BlogDetails({ post, onBack }) {
  return (
    <section className="details-page">

      <button className="back-btn" onClick={onBack}>
        ← Back to Blogs
      </button>

      <div className="details-container">

        <img
          src={post.image}
          alt={post.title}
          className="details-image"
        />

        <div className="details-content">

          <span className="blog-category">
            {post.category}
          </span>

          <h1>{post.title}</h1>

          <div className="details-meta">
            <span>✍️ By {post.author}</span>
            <span>📅 {post.date}</span>
          </div>

          <div className="details-divider"></div>

          <h2>About This Article</h2>

          <p className="details-description">
            {post.description}
          </p>

          <p className="details-description">
            Welcome to our blog! In this article, we explore
            {` ${post.title.toLowerCase()}`} and learn more
            about its important concepts and practical uses.
            Keep exploring and continue learning!
          </p>

          <button className="back-btn" onClick={onBack}>
            ← Explore More Articles
          </button>

        </div>
      </div>
    </section>
  );
}

export default BlogDetails;
