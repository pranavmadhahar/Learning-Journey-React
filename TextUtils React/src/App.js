// import logo from './logo.svg';
// import { useInsertionEffect, useState } from 'react';
import './App.css';
import About from './Components/About';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import Alert from './Components/Alert';
import React, {useState} from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';



function App() {

    const [mode, setMode] = useState ('light');
    const [alert, setAlert] = useState(null);

    const showAlert = (message, type) => {
            setAlert({
                message: message,
                type: type,
            });

            setTimeout(() => {
                
                setAlert(null);

            }, 1500);
    }

    const removeBodyClasses = () =>{
        
        document.body.classList.remove('bg-dark');
        document.body.classList.remove('bg-light');
        document.body.classList.remove('bg-primary');
        document.body.classList.remove('bg-secondary');
        document.body.classList.remove('bg-success');
        document.body.classList.remove('bg-danger');
        document.body.classList.remove('bg-warning');
        
    }
    
    const toggleMode = (cls) => {

        removeBodyClasses();
        document.body.classList.add("bg-" + cls);
        showAlert(`${cls} mode has been enabled`, 'success : ');
        setMode(cls);

        // if(mode === 'light'){
        //     setMode('dark');
        //     document.body.style.backgroundColor = "black"
        //     document.body.style.color = "white";
           
        // }
        // else{
        //     setMode('light')
        //     document.body.style.backgroundColor =  'white';
        //     document.body.style.color = 'black';
        //     showAlert('Light Mode has been enabled', 'success ');
            
        // }
        
    }

 return (
  <>
      
    <BrowserRouter>

    <Navbar title = "TextUtils" aboutTitle = "About" mode = {mode} toggleMode = {toggleMode}/> 
    <Alert alert = {alert} showAlert = {showAlert}/>
           
        <Routes>
               
            <Route exact path = "/" element = {<div className="container my-3"> <TextForm heading = "Enter your text here" mode = {mode} showAlert = {showAlert}  alert = {alert} toggleMode = {toggleMode}/></div>} />
            <Route exact path = "/home" element = {<div className="container my-3"> <TextForm heading = "TextUtils - Word Counter | Character Counter | Remove Extra Spaces" mode = {mode} showAlert = {showAlert}  alert = {alert} toggleMode = {toggleMode}/></div>} />
            <Route exact path = "/about" element = {<div className="container my-3"> <About mode = {mode}/> </div>} />
                   
        </Routes>

    </BrowserRouter>
  
 </>
   
 );
}



export default App;



//* <> <Navbar title = "TextUtils" aboutTitle = "About" mode = {mode} toggleMode = {toggleMode}  /> <Alert alert = {alert} showAlert = {showAlert}/> </> */}
