import { FaHome, FaFileAlt, FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

function Sidebar({ setFilter }) {
  return (
    <div className="sidebar">

      <h2>✍ Blog Manager</h2>

      <ul>

        <li onClick={() => setFilter("All")}>
          <FaHome /> Dashboard
        </li>

        <li onClick={() => setFilter("Published")}>
          <FaFileAlt /> Published
        </li>

        <li onClick={() => setFilter("Draft")}>
          <FaEdit /> Drafts
        </li>

      </ul>

      <Link to="/create">
        <button className="create-btn">
          Create Blog
        </button>
      </Link>

    </div>
  );
}

export default Sidebar;