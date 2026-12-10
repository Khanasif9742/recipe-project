import React, { useState, useEffect } from "react";
import { fetchRecipes } from "../utils/api";
import RecipeCard from "../components/RecipeCard";
import "./Home.css";
import Loader from "../components/Loader";
import RecipeModal from "../components/RecipeModal";
import SearchBar from "../components/SearchBar";

const Home = ({ resetHome }) => {
  const [chickenRecipes, setChickenRecipes] = useState([]);
  const [soupRecipes, setSoupRecipes] = useState([]);
  const [exploreAll, setExploreAll] = useState([]);

  const [visibleCount, setVisibleCount] = useState(15);
  const [loading, setLoading] = useState(true);

  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  // Reset Home / Search
  useEffect(() => {
    setSearchQuery("");
    setRecipes([]);
    setSelectedRecipe(null);
  }, [resetHome]);

  // Fetch Home Recipes
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Chicken recipes
        const chicken = await fetchRecipes("chicken");
        setChickenRecipes(chicken.slice(0, 6));

        // Soup recipes
        const soup = await fetchRecipes("soup");
        setSoupRecipes(soup.slice(0, 6));

        // Explore all recipes
        const all = await fetchRecipes("a");
        setExploreAll(all);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Search
  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (query.trim() === "") {
      setRecipes([]);
      return;
    }

    try {
      setLoading(true);

      const results = await fetchRecipes(query);
      setRecipes(results);
    } catch (error) {
      console.error("Search error:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Clear Search
  const clearSearch = () => {
    setSearchQuery("");
    setRecipes([]);
  };

  // Show More
  const showMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  // Loading
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="home-container">

      {/* Search Bar */}
      <SearchBar
        onSearch={handleSearch}
        onClear={clearSearch}
      />

      {/* ================= SEARCH RESULTS ================= */}
      {searchQuery ? (
        <div className="section">

          <h2>
            Search Results for "{searchQuery}"
          </h2>

          {recipes.length > 0 ? (
            <div className="Recipe-grid">

              {recipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  Recipe={r}
                  selected={setSelectedRecipe}
                />
              ))}

            </div>
          ) : (
            <p>
              No recipes found for "{searchQuery}"
            </p>
          )}

        </div>
      ) : (

        <>
          {/* ================= CHICKEN RECIPES ================= */}
          <div className="section">

            <h2>Chicken Recipes</h2>

            <div className="Recipe-grid">

              {chickenRecipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  Recipe={r}
                  selected={setSelectedRecipe}
                />
              ))}

            </div>

          </div>


          {/* ================= SOUP RECIPES ================= */}
          <div className="section">

            <h2>Soup Recipes</h2>

            <div className="Recipe-grid">

              {soupRecipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  Recipe={r}
                  selected={setSelectedRecipe}
                />
              ))}

            </div>

          </div>


          {/* ================= EXPLORE ALL ================= */}
          <div className="section">

            <h2>Explore All Recipes</h2>

            <div className="Recipe-grid">

              {exploreAll
                .slice(0, visibleCount)
                .map((r) => (
                  <RecipeCard
                    key={r.idMeal}
                    Recipe={r}
                    selected={setSelectedRecipe}
                  />
                ))}

            </div>


            {/* Show More Button */}
            {visibleCount < exploreAll.length && (
              <button
                className="load-more"
                onClick={showMore}
              >
                Show More
              </button>
            )}

          </div>
        </>

      )}


      {/* ================= RECIPE MODAL ================= */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

    </div>
  );
};

export default Home;


