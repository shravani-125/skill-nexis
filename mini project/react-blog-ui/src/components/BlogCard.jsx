
function BlogCard({ post, onReadMore }) {
  return (
    <div className="blog-card">

      <img
        src={post.image}
        alt={post.title}
        className="blog-image"
      />

      <div className="blog-content">

        <span className="blog-category">
          {post.category}
        </span>

        <h3>{post.title}</h3>

        <p className="blog-description">
          {post.description}
        </p>

        <div className="blog-meta">
          <span>By {post.author}</span>
          <span>{post.date}</span>
        </div>

        <button
          className="read-more"
          onClick={() => onReadMore(post)}
        >
          Read More →
        </button>

      </div>
    </div>
  );
}

export default BlogCard;
