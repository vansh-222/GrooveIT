import React, { useState } from 'react';
import { HiOutlineMenu } from 'react-icons/hi'; 

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="flex items-center  justify-between w-full pb-6 bg-transparent">
      <div className="flex items-center gap-3 flex-1 w-full">
        
        
        <button className="flex items-center justify-center p-3.5 bg-[#fe366f1c]  rounded-md text-white hover:text-white hover:bg-[#FE366E] transition">
          <HiOutlineMenu className="text-xl" />
        </button>
        
     
        <div className="w-full max-w-[525px]">
          <input 
            type="text" 
            placeholder="Search songs, albums ..." 
            className="w-full bg-[#17171B] text-gray-200 placeholder-gray-400 px-4 py-3.5 border border-[#17171B] focus:bg-[#0f0f11] rounded-md focus:outline-none focus:border-[#ffffff] transition text-medium font-medium"
          />
        </div>

      </div>

     
    <div className="flex items-center gap-6 pl-4 shrink-0 mr-12 lg:mr-4">
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <span className="text-white font-semibold text-sm">Welcome!</span>
            <div className="w-9 h-9 bg-[#ff3366] rounded-md flex items-center justify-center text-white cursor-pointer font-bold text-sm">
              V
            </div>
          </div>
        ) : (
          <>
            <button className="text-white font-bold text-sm hover:text-[#ff3366] transition">
              Sign Up
            </button>
           
            <button className="bg-[#ff3366] text-white font-bold text-sm px-4 py-2 rounded-md hover:bg-[#e6225e] transition">
              Log In
            </button>
          </>
        )}
      </div>
      
    </nav>
  );
};

export default Navbar;