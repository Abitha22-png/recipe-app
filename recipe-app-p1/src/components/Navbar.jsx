import SearchBar from "./SearchBar";
import Favorites from "../pages/Favorites";


const Navbar = () => {
    return (
      <nav className="sticky top-0 z-50 bg-blue-600 shadow-md">
  <div className="max-w-8xl mx-auto px-6 h-[70px] flex items-center justify-between">
    
    <div className="flex items-center gap-2 text-white">
      <span className="text-2xl">🍽️</span>
      <h3>RecipeHub</h3>
    </div>

      <div>
    <SearchBar />
  </div>
  <div>
    <Favorites/>
  </div>

  </div>

</nav>

    )
}

export default Navbar;