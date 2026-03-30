import React from 'react';
import Sidebar from './components/sidebar';
import Navbar from './components/navbar';
import Rightbar from './components/rightbar';
import Discover from "./components/Discover";

const App = () => {
  return (

    <div className="min-h-screen bg-[#121212] font-sans flex text-white overflow-hidden">


      <div className="w-[200px] flex-shrink-0">
        <Sidebar />
      </div>


      <main className="flex-1 bg-[#17171B] flex flex-col h-screen overflow-y-auto">
        <div className="p-3">
          <Navbar />


        </div>

        <div className="flex-1 overflow-y-auto">
        <Discover />
      </div>
   
      </main>


      <div className="w-[320px] flex-shrink-0 bg-[#1F1F25] border-l border-gray-800">
        <Rightbar />
      </div>

      

    </div >
  );
};

export default App;

