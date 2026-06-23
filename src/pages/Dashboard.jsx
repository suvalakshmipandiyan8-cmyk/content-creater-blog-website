import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import BlogCard from "../components/BlogCard";

function Dashboard() {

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

  const [blogs, setBlogs] = useState([
    ...defaultBlogs,
    ...savedBlogs
  ]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] =
    useState("All");

  const remove = (id) => {

    if (id <= 2) {
      alert(
        "Default blogs cannot be deleted."
      );
      return;
    }

    const updated =
      blogs.filter(
        blog => blog.id !== id
      );

    setBlogs(updated);

    localStorage.setItem(
      "blogs",
      JSON.stringify(
        updated.filter(
          blog => blog.id > 2
        )
      )
    );
  };

  const filtered = blogs.filter(blog => {

    const searchMatch =
      blog.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );

    const filterMatch =
      filter === "All"
        ? true
        : blog.status === filter;

    return (
      searchMatch &&
      filterMatch
    );
  });

  return (
    <div className="container">

      <Sidebar
        setFilter={setFilter}
      />

      <div className="main">

        <Topbar
          search={search}
          setSearch={setSearch}
        />

        <h1>
          Welcome Creator 👋
        </h1>

        <div className="stats">

          <div className="box">
            <h2>
              {blogs.length}
            </h2>
            <p>Total Blogs</p>
          </div>

          <div className="box">
            <h2>
              {
                blogs.filter(
                  blog =>
                    blog.status ===
                    "Draft"
                ).length
              }
            </h2>

            <p>Drafts</p>
          </div>

          <div className="box">
            <h2>
              {
                blogs.filter(
                  blog =>
                    blog.status ===
                    "Published"
                ).length
              }
            </h2>

            <p>Published</p>
          </div>

        </div>

        <div className="blogs">

          {filtered.map(blog => (

            <BlogCard
              key={blog.id}
              blog={blog}
              remove={remove}
            />

          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;