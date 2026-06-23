function Topbar({ search, setSearch }) {
  return (
    <div className="topbar">
      <input
        type="text"
        placeholder="Search blogs..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />
    </div>
  );
}

export default Topbar;