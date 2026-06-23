import { Link } from "react-router-dom";

function BlogCard({ blog, remove }) {
  return (
    <div className="blog-card">
      <img
        src={blog.image}
        alt={blog.title}
      />

      <div className="status">
        {blog.status}
      </div>

      <h2>{blog.title}</h2>

      <p>{blog.content}</p>

      <div className="buttons">

        <Link to={`/blog/${blog.id}`}>
          <button>View</button>
        </Link>

        <Link to={`/edit/${blog.id}`}>
          <button>Edit</button>
        </Link>

        <button
          onClick={() =>
            remove(blog.id)
          }
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default BlogCard;