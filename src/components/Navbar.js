import React from 'react'
import { Link } from 'react-router-dom'




const Navbar = () => {
  return ( 
  <>
    <div className='bg-gradient-to-r from-rose-200 to-rose-400   '>
    <i className="fa-solid fa-cart-shopping"></i>
    <img src='' alt='' className=' items-end'/>

            <nav className="bg-transparent text-fuchsia-900 flex align items-center justify-between"> 
            {/* <svg className="fill-current h-8 w-8 mr-2" width="54" height="54" viewBox="0 0 54 54" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 22.1c1.8-7.2 6.3-10.8 13.5-10.8 10.8 0 12.15 8.1 17.55 9.45 3.6.9 6.75-.45 9.45-4.05-1.8 7.2-6.3 10.8-13.5 10.8-10.8 0-12.15-8.1-17.55-9.45-3.6-.9-6.75.45-9.45 4.05zM0 38.3c1.8-7.2 6.3-10.8 13.5-10.8 10.8 0 12.15 8.1 17.55 9.45 3.6.9 6.75-.45 9.45-4.05-1.8 7.2-6.3 10.8-13.5 10.8-10.8 0-12.15-8.1-17.55-9.45-3.6-.9-6.75.45-9.45 4.05z"/></svg> */}

        <span className="justify-items-center mx-4 px-5 py-4 font-bold text-3xl text-fuchsia-900 hover:text-lime-900"><i>Saundarya</i></span>
        <ul className="px-28 py-4 flex space-x-11 justify-end ">
            <Link to="/" className="mx-2 cursor-pointer"><li className="font-bold hover:text-fuchsia-800">Home</li></Link>
            <Link to="/about" className="mx-2 cursor-pointer"><li className="font-bold hover:text-white">About</li></Link>
            <Link to="/catalogue" className="mx-2 cursor-pointer"><li className="font-bold hover:text-white">Catalogue</li></Link>
            <Link to="/contact" className="mx-2 cursor-pointer"><li className="font-bold hover:text-white">Contact</li></Link>
        </ul>
        </nav>
    </div>

    </>

  )
}

export default Navbar


// import React from 'react'
// // import { Link } from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <div>

// <nav className="flex items-center justify-between flex-wrap bg-teal-500 p-6">
//   <div className="flex items-center flex-shrink-0 hover:text-white mr-6">
//     <svg className="fill-current h-8 w-8 mr-2" width="54" height="54" viewBox="0 0 54 54" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 22.1c1.8-7.2 6.3-10.8 13.5-10.8 10.8 0 12.15 8.1 17.55 9.45 3.6.9 6.75-.45 9.45-4.05-1.8 7.2-6.3 10.8-13.5 10.8-10.8 0-12.15-8.1-17.55-9.45-3.6-.9-6.75.45-9.45 4.05zM0 38.3c1.8-7.2 6.3-10.8 13.5-10.8 10.8 0 12.15 8.1 17.55 9.45 3.6.9 6.75-.45 9.45-4.05-1.8 7.2-6.3 10.8-13.5 10.8-10.8 0-12.15-8.1-17.55-9.45-3.6-.9-6.75.45-9.45 4.05z"/></svg>
//     <span className="font-semibold text-xl tracking-tight">Tailwind CSS</span>
//   </div>
//   <div className="block lg:hidden">
//     <button className="flex items-center px-3 py-2 border rounded text-teal-200 border-teal-400 hover:hover:text-white hover:border-white">
//       <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><title>Menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"/></svg>
//     </button>
//   </div>
//   <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto">
//     <div className="text-sm lg:flex-grow">
//       <a href="#responsive-header" className="block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:hover:text-white mr-4">
//         Docs
//       </a>
//       <a href="#responsive-header" className="block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:hover:text-white mr-4">
//         Examples
//       </a>
//       <a href="#responsive-header" className="block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:hover:text-white">
//         Blog
//       </a>
//     </div>
//     <div>
//       <a href="#" className="inline-block text-sm px-4 py-2 leading-none border rounded hover:text-white border-white hover:border-transparent hover:text-teal-500 hover:bg-white mt-4 lg:mt-0">Download</a>
//     </div>
//   </div>
// </nav>
      
//     </div>
//   )
// }

// export default Navbar

