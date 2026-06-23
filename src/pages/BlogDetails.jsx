import { useParams } from "react-router-dom";

function BlogDetails() {

  const { id } = useParams();

  const defaultBlogs = [
    {
      id: 1,
      title: "Writing Skills",
      content: "Learn writing skills easily.",
      status: "Published",
      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
    },
    {
      id: 2,
      title: "Freelance Journey",
      content: "My freelance experience.",
      status: "Draft",
      image:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a"
    }
  ];

  const savedBlogs =
    JSON.parse(localStorage.getItem("blogs")) || [];

  const allBlogs = [
    ...defaultBlogs,
    ...savedBlogs
  ];

  const blog = allBlogs.find(
    item => item.id == id
  );

  if (!blog) {
    return <h1>Blog Not Found</h1>;
  }

  return (
    <div className="details">

      <h1>{blog.title}</h1>

      <img
        src={blog.image}
        alt={blog.title}
      />

      <p>{blog.content}</p>

      <h3>Status: {blog.status}</h3>

    </div>
  );
}

export default BlogDetails;