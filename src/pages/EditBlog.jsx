import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditBlog() {

  const { id } = useParams();
  const navigate = useNavigate();

  const blogs =
    JSON.parse(localStorage.getItem("blogs")) || [];

  const currentBlog =
    blogs.find(blog => blog.id == id);

  if (!currentBlog) {
    return (
      <div className="form">
        <h1>Default blogs cannot be edited.</h1>
      </div>
    );
  }

  const [title, setTitle] =
    useState(currentBlog.title);

  const [content, setContent] =
    useState(currentBlog.content);

  const [image, setImage] =
    useState(currentBlog.image);

  const [status, setStatus] =
    useState(currentBlog.status);

  const updateBlog = () => {

    const updatedBlogs =
      blogs.map(blog => {

        if (blog.id == id) {
          return {
            ...blog,
            title,
            content,
            image,
            status
          };
        }

        return blog;
      });

    localStorage.setItem(
      "blogs",
      JSON.stringify(updatedBlogs)
    );

    navigate("/");
  };

  return (
    <div className="form">

      <h1>Edit Blog</h1>

      <input
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <textarea
        rows="8"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
      />

      <input
        value={image}
        onChange={(e) =>
          setImage(e.target.value)
        }
      />

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
      >
        <option>Draft</option>
        <option>Published</option>
      </select>

      <button onClick={updateBlog}>
        Update Blog
      </button>

    </div>
  );
}

export default EditBlog;