import React from 'react'
import Navbar from '../../components/Navbar'
import Main from '../../components/Main'

const Catalogue = () => {
  return (


    <>
    <div>
    <Navbar/>
    <Main/>


    </div>



    <div>
      <h1 className="text-4xl font-bold flex justify-center  px-52 py-10">About Page</h1>
    </div>






<div className="bg-gray-100">
  {/* <!-- Navigation --> */}
  <nav className="bg-rose-300 text-fuchsia-900 p-4">
    <div className="container mx-auto">
      <div className="flex justify-between items-center">
        <span className="text-xl font-bold">Saundarya</span>
        <ul className="flex space-x-4">
          <li><a href="/" className="hover:text-gray-300">Home</a></li>
          <li><a href="/" className="hover:text-gray-300">Catalogue</a></li>
          <li><a href="/" className="hover:text-gray-300">Contact</a></li>
        </ul>
      </div>
    </div>
  </nav>

  {/* <!-- Main Content --> */}
  <div className="container mx-auto my-8 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {/* <!-- Product Card --> */}
    <div className="bg-white shadow-md rounded-md overflow-hidden">
      <img src="pexels-mareefe-932577.jpg" alt="" className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">Product Name</h2>
        <p className="text-gray-700 mb-2">Product Description lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p className="text-gray-800 font-bold">MRP: 999.99</p>
        {/* <button className="mt-4 bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700">Add to Cart</button> */}
      </div>
    </div>

    {/* <!-- Repeat Product Card for other products -->
    <!-- Example: */}
    <div className="bg-white shadow-md rounded-md overflow-hidden">
      <img src="pexels-mareefe-1638280.jpg" alt="" className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">Product Name</h2>
        <p className="text-gray-700 mb-2">Product Description lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p className="text-gray-800 font-bold">MRP: 599.99</p>
        {/* <button className="mt-4 bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700">Add to Cart</button> */}
      </div>
    </div>

    <div className="bg-white shadow-md rounded-md overflow-hidden">
      <img src="pexels-suzyhazelwood-1309426.jpg" alt="" className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">Product Name</h2>
        <p className="text-gray-700 mb-2">Product Description lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p className="text-gray-800 font-bold">MRP: 799.99</p>
        {/* <button className="mt-4 bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700">Add to Cart</button> */}
      </div>
    </div>

  </div>

  {/* <!-- Footer --> */}
  <footer className="bg-lime-900 text-white py-8">
    <div className="container mx-auto text-center">
      <p>&copy; 2024 Your Company. All rights reserved.</p>
    </div>
  </footer>
</div>
</>










  )
}

export default Catalogue

