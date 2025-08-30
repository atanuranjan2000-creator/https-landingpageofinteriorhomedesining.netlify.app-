// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div classNameNameName="App">
//       <header classNameNameName="App-header">
//         <img src={logo} classNameName="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           classNameName="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


// import React, { useState } from 'react';
// import Barcode from 'react-barcode';

// const App = () => {
//   const [products,setProducts]=useState([])
//   const [productName,setProductName]=useState("")
//   const [price,setPrice]=useState("")
//   const [description,setDescription]=useState("")
//   const handleProduct=()=>{
//     if(productName&&price&&description){
//       const data = [{price:price,name:productName,desc:description},...products]
//        setProducts(data)
//        setDescription("")
//        setPrice("")   
//        setProductName("")
//     }else{
//       alert("Please fill all the field")
//     }
//   }
//   // const renderDisplayValue = (value) =>{
//   //   // Customize the display value as needed
//   //   return (
//   //     <text x="10" y="20" fontSize="12" fill="#000000">
//   //       {value}
//   //     </text>
//   //   );
//   // };
//   return (
//     <div  classNameName=' h-full flex flex-col  w-full items-center justify-center'>

//       <div classNameName='flex flex-col gap-3'>
//       <p classNameName='font-bold text-black text-[30px]'>Add Product</p>
//       <input placeholder='Name' type="text" value={productName} onChange={(e)=>setProductName(e.target.value)}/>
//       <input placeholder='Price' type="number" value={price} onChange={(e)=>setPrice(e.target.value)}/>
//       <input placeholder='Description' type="text" value={description} onChange={(e)=>setDescription(e.target.value)}/>
//       <button onClick={handleProduct} classNameName='justify-end   flex px-4 py-2 rounded-md'>Add product</button>


//       </div>
      
//       <div classNameName='flex flex-col gap-3 justify-center w-[500px] mt-3'>
//       <p classNameName='font-bold text-black text-[30px]'>All Product</p>

//       {
//        products?.map((value,i)=>
//         <div key={i} classNameName='border-2 p-4 flex flex-col gap-2 rounded-md w-full'>
//            <p classNameName='font-medium '>Name: {value?.name}</p>
//            <p>Price: {value?.price}</p>
//            <p>Description: {value?.desc}</p>
//            <Barcode height={"32px"}  background="transparent"  value={` ${value.name} `} displayValue={true}/>
//         </div>
//         )
//       }
        
//       </div>
      
//     </div>
//   )
// }

// export default App









// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Approuter from './router/Approuter'

const App = () => {

  return (
   <>
    <Approuter/>
   </>
  )
}

export default App

