import React from "react"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./views/Header.js";
import SignatureJs from "./views/SignatureJs.js"
import './App.css';

function App() {
 return(
      <div className="App">
    <Router>
<Routes>
<Route path="/" element={<Header />} />
{/* <Route path="/signature" element={<SignatureJs />} />  */}
</Routes>
</Router>
    </div>
 );
  
}

export default App;
