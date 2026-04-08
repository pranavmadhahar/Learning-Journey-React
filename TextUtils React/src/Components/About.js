import React from 'react';

export default function About(props) {

    let myStyle = {

        color: props.mode === 'dark' ? 'white':'black',
        backgroundColor: props.mode === 'dark' ? 'black':'white',
        border: '1px solid',
        borderColor: props.mode === 'dark' ? 'white':'black',
        // filter: 'invert(1)',

    }
          
  return (
    <div className="container"  >
        <h1 className="my-3" style = {{color: props.mode === 'dark' ? 'white':''}} >About Us</h1>
      <div className="accordion" id="accordionExample">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
              style = {myStyle}
            >
              Analyze Your Text
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style = {myStyle}>
             TextUtils provides an efficient way to analyze and arrange your text. Whether it is word count, character count, empty spaces removal or calculating approx time to read.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
              style = {myStyle}
            >
              Absolutely Free to Use
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style = {myStyle}>
              TextUtils is absolutely free tool that provides instant character count, word count data for a given text. It is a great tool suitable for writing text with word or character limits.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
              style = {myStyle}
            >
              Browser Compatible
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style = {myStyle}>
              This text analyzer software works with all the polular browsers like Chrome, Firefox, Internet Explorer, Microsoft Edge, Safari and Opera. It is most suitable to count characters in facebook, blogs, books, excel worksheets, PDF documents, essays etc.
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
