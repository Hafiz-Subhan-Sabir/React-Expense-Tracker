import React, { useState } from "react";

const Sidebar: React.FC = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className={`transition-all ${open ? "w-64" : "w-16"} bg-gray-100 h-screen shadow-md`}>
      <button
        className="p-2 bg-gray-300 w-full text-left"
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide" : "Show"}
      </button>

      {open && (
        <ul className="p-4 space-y-4">
          <li>Dashboard</li>
          <li>Add Expense</li>
          <li>Reports</li>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;
