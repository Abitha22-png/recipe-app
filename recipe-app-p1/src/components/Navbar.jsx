const Navbar = () => {
    return ( 
        <nav className="sticky top-0 z-50 bg-white shadow-md">
       <div className="max-w-7xl mx-auto h-[70px] px-6 flex items-center justify-between">
         <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-3xl">🍽️</span>
          <h3 className="text-2xl font-bold text-orange-500">
            RecipeHub
          </h3>
        </div>
        </div>
        </nav>
       
        )
}

export default Navbar;