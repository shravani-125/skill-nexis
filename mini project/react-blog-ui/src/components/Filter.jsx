
function Filter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="filter-container">

      {categories.map((category) => (
        <button
          key={category}
          className={
            selectedCategory === category
              ? "filter-btn active"
              : "filter-btn"
          }
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}

    </div>
  );
}

export default Filter;
