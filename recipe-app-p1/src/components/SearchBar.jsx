function SearchBar(){
    return (
    
     <div className="w-1/2 hidden md:block">
          <input
            type="text"
            placeholder="Search recipes..."
            className="w-full rounded-full border border-gray-300 px-5 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
          />
        </div>
    );
}

export default SearchBar;