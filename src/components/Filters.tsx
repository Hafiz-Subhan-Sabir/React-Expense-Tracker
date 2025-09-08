import React from "react";

type FilterProps = {
    selectedType : "All" | "Expense" | "Income";
    setSelectedType : (value: "All" | "Expense" | "Income") => void;
    selectedCategory : "All" | "Salary" | "Food" | "Rent" | "Travel" ;
    setSelectedCategory : (value : "All" | "Salary" | "Food" | "Rent" | "Travel") => void;
    startDate : string;
    setStartDate : (v: string) => void; 
    endDate : string;
    setEndDate : (v: string) => void; 
    applyFilters : () => void; 
};

const Filters : React.FC <FilterProps> = ({
    selectedType,
    setSelectedType,
    selectedCategory,
    setSelectedCategory,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    applyFilters,
    }) =>{
    return(
        <div className="bg-gray-50 p-4 rounded-lg shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Type Filter */}
            <div>
                <label className="block text-sm font-medium">Type</label>
                <select
                    value={selectedType}
                    onChange={(e)=> setSelectedType(e.target.value as "All" | "Expense" |"Income")}
                    className="w-full border rounded-lg p-2 mt-1"
                >
                    <option value="All">All</option>
                    <option value="Expense">Expense</option>
                    <option value="Income">Income</option>
                </select>
            </div>
            {/* Category Filter */}
            <div>
                <label className="block text-sm font-medium">Category</label>
                <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as "All" | "Salary" | "Food" | "Travel" | "Rent")}
                    className="w-full border rounded-lg p-2 mt-1"
                >
                    <option value="All">All</option>
                    <option value="Salary">Salary</option>
                    <option value="Food">Food</option>
                    <option value="Rent">Rent</option>
                    <option value="Travel">Travel</option>
                </select>
                {/* Start Date */}
                <div>
                    <label className="block text-sm font-medium">Start Date</label>
                    <input 
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        type="date"
                        className="w-full border rounded-lg p-2 mt-1"
                    />
                </div>

                {/* End Date */}
                <div>
                    <label className="block text-sm font-medium">End Date</label>
                    <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full border rounded-lg p-2 mt-1"
                    />
                </div>    
            </div>
            <button
                onClick={applyFilters}
                className="mt-4 h-14 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
                >
                Apply Filters
            </button>
        </div>        
    )
};

export default Filters;