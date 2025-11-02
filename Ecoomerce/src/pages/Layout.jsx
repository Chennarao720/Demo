// import React, { useContext } from 'react'
// import Navbar from '../Components/Navbar'
// import { Outlet } from 'react-router-dom'
// // import Coursel from './Coursel'
// // import Home from './Home'
// import { Context } from '../GlobalContext/MyContextProvider'
// import Cart from './Cart'
// import { ToastContainer } from 'react-toastify'
// import Footer from '../Components/Footer'
// import AnimatedHover from '../Components/Fra'
// import DemoCarousel from '../Components/Coursel';



// const Layout = () => {
//   let con=useContext(Context)
//   let{userDisplay,showUser}=con
//   return <>
//   <Navbar/>
  
// {/* <DemoCarousel/> */}
//  <div
//   className={`absolute right-2 top-24 z-10 w-72 bg-white border-2 border-gray-300 rounded-lg shadow-xl p-4 transition-all duration-300 ${
//     userDisplay ? "block" : "hidden"
//   }`}
// >
//   <h2 className="text-lg font-semibold text-gray-800 text-center mb-3">Login</h2>

//   <div className="flex flex-col space-y-2 text-sm">
//     {/* Username */}
//     <div className="flex flex-col">
//       <label className="text-gray-600">Username</label>
//       <input
//         type="text"
//         placeholder="Enter username"
//         className="border border-gray-300 rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
//       />
//     </div>

//     {/* Email */}
//     <div className="flex flex-col">
//       <label className="text-gray-600">Email</label>
//       <input
//         type="email"
//         placeholder="Enter email"
//         className="border border-gray-300 rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
//       />
//     </div>

//     {/* Phone */}
//     <div className="flex flex-col">
//       <label className="text-gray-600">Phone</label>
//       <input
//         type="tel"
//         placeholder="Enter phone"
//         className="border border-gray-300 rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
//       />
//     </div><br />

//     <button className='border -2 w-[50%] p-2 bg-green-500 text-white rounded-xl m-auto text-bold cursor-pointer'>Login</button>
//   </div>
// </div>

// <ToastContainer/>

  
// <Outlet />
// <Footer/>
// {/* <AnimatedHover></AnimatedHover> */}

      
//   </>
// }

// export default Layout

// Layout.jsx
import React, { useContext } from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";
import { Context } from "../GlobalContext/MyContextProvider";
import { ToastContainer } from "react-toastify";
import Footer from "../Components/Footer";

const Layout = () => {
  let con = useContext(Context);
  let { userDisplay } = con;

  return (
    <>
      <Navbar />

      {/* Login Popup */}
      <div
        className={`absolute right-2 top-24 z-10 w-72 bg-white border-2 border-gray-300 rounded-lg shadow-xl p-4 transition-all duration-300 ${
          userDisplay ? "block" : "hidden"
        }`}
      >
        <h2 className="text-lg font-semibold text-gray-800 text-center mb-3">Login</h2>

        <div className="flex flex-col space-y-2 text-sm">
          <div className="flex flex-col">
            <label className="text-gray-600">Username</label>
            <input
              type="text"
              placeholder="Enter username"
              className="border border-gray-300 rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-600">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="border border-gray-300 rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-600">Phone</label>
            <input
              type="tel"
              placeholder="Enter phone"
              className="border border-gray-300 rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
            />
          </div>

          <button className="mt-4 border-2 w-[50%] p-2 bg-green-500 text-white rounded-xl m-auto font-bold cursor-pointer">
            Login
          </button>
        </div>
      </div>

      <ToastContainer />

      {/* Page content (changes with route) */}
      <div className="min-h-[80vh]">
        <Outlet />
      </div>

      <Footer />
    </>
  );
};

export default Layout;
