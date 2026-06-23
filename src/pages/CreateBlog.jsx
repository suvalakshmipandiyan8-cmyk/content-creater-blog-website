import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateBlog() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("Draft");

  const saveBlog = () => {

    const oldBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    const newBlog = {
      id: Date.now(),
      title,
      content,
      image,
      status
    };

    localStorage.setItem(
      "blogs",
      JSON.stringify([...oldBlogs, newBlog])
    );

    navigate("/");
  };

  return (
    <div className="form">

      <h1>Create Blog</h1>

      <input
        placeholder="Title"
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <textarea
        rows="8"
        placeholder="Content"
        onChange={(e) =>
          setContent(e.target.value)
        }
      />

      <input
        placeholder="Image URL"
        onChange={(e) =>
          setImage(e.target.value)
        }
      />

      <select
        onChange={(e) =>
          setStatus(e.target.value)
        }
      >
        <option>Draft</option>
        <option>Published</option>
      </select>

      <button onClick={saveBlog}>
        Save Blog
      </button>

    </div>
  );
}

export default CreateBlog;