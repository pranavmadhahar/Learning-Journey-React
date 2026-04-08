import React, {useState} from 'react'


export default function TextForm(props) {

    const [text, setText] = useState("");
    
    const handleUpClick = () => {
       
        let newText = text.toUpperCase();
        setText (newText);
        props.showAlert("Converted to Uppercase", "success ");
    }
    
    const handleLoClick = () => {
        let newText = text.toLowerCase();
        setText (newText);
        props.showAlert("Converted to Lowercase", "success ");
    }
    
    const handleClearClick = () => {
        let newText = ""
        setText (newText);
    }
    
    const handleCopy = () => {
        let text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value); 
        document.getSelection().removeAllRanges();
        props.showAlert("Copied to Clipboard", "Success ");
    }
    
    const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        props.showAlert("All Sorted", "Success ");
    }

    const handleOnChange = (event) => {
       
        setText(event.target.value);
    }
    
   
    
    return (

        <>

    <div className='container'style = {{color: props.mode==='dark'?'white':'black'}}>
        <h1 className = "mb-4 ">{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" style = {{backgroundColor: props.mode=== 'dark' ? '#2d3436': 'white', color: props.mode === 'dark' ? 'white': 'black'}} value = {text} onChange = {handleOnChange} id="myBox" rows="8"></textarea>
        </div>
        <button disabled = {text.length === 0} style = {{backgroundColor: props.mode=== 'dark' ? '#2d3436': '', color: props.mode === 'dark' ? 'white': ''}} className="btn btn-primary mx-2 my-2" onClick = {handleUpClick} >Convert to Uppercase</button>
        <button disabled = {text.length === 0} style = {{backgroundColor: props.mode=== 'dark' ? '#2d3436': '', color: props.mode === 'dark' ? 'white': ''}} className="btn btn-primary mx-2 my-2" onClick = {handleLoClick} >Convert to Lowercase</button>
        <button disabled = {text.length === 0} style = {{backgroundColor: props.mode=== 'dark' ? '#2d3436': '', color: props.mode === 'dark' ? 'white': ''}} className="btn btn-primary mx-2 my-2" onClick = {handleClearClick} >Clear Content</button>
        <button disabled = {text.length === 0} style = {{backgroundColor: props.mode=== 'dark' ? '#2d3436': '', color: props.mode === 'dark' ? 'white': ''}} className="btn btn-primary mx-2 my-2" onClick = {handleCopy} >Copy Text</button>
        <button disabled = {text.length === 0} style = {{backgroundColor: props.mode=== 'dark' ? '#2d3436': '', color: props.mode === 'dark' ? 'white': ''}} className="btn btn-primary mx-2 my-2" onClick = {handleExtraSpaces} >Remove Extra Spaces</button>

    </div>
    <div className="container my-2" style = {{color: props.mode==='dark'?'white':'black'}}>
        <h2>Your text summary</h2>
        <p> <b>{text.split(/\s+/).filter((element) => {return element.length !== 0}).length} </b> words and <b> {text.length} </b>characters</p>
        <p> <b> {0.008 * text.split(" ").filter((element) => {return element.length !== 0}).length} </b> minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Nothing to preview!"}</p>

    </div>
    </>
  )
}

