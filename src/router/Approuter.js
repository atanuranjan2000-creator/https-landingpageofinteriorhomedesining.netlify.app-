import React from 'react'
import {HashRouter as Router,Route,Routes} from "react-router-dom"
import * as routesKey from "../constant/routes"
import * as pages from "../pages"

const Approuter = () => {
  return (
<Router>
<Routes>
<Route path={routesKey.HOME} element={<pages.Home/>}  />
{/* <Route path={routesKey.ABOUT} element={<pages.About/>}/> */}
{/* <Route path={routesKey.CATALOGUE} element={<pages.Catalogue/>}/> */}
<Route path={routesKey.CONTACT} element={<pages.Contact/>}/>
{/* <Route path={routesKey.KNOWMORE} element={<pages.Knowmore/>}/> */}
</Routes>
</Router>
    
  )
}

export default Approuter
