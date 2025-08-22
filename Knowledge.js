
// using CDN links is not recommended for production as it may be slow and may not work in some cases. It is recommended to use npm to install react and react-dom 
<div>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script> 

    <body>
        <div id="root"></div>
        <script src="./App.js"></script>
    </body>

    // use JavaScript to create the same heading element and render it to the DOM
    <script>
        const heading = document.createElement("h1");
        heading.innerHTML = "Hello World from JavaScript";

        const root = document.getElementById("root");
        root.appendChild(heading);
    </script>
</div>


// use React to create the same heading element and render it to the DOM
/**
* 
* ReactElement(Object) => HTML(Browser Understands)
* 
* <div id="child2">
*      <h1>I'm h1 tag</h1>
*      <h2>I'm h1 tag</h2>
* </div>
* 
* const parent = React.createElement("div", { id: "parent" },
*      React.createElement("div", { id: "child"}, [
*          React.createElement("h1", {}, "I'm h1 tag"),
*          React.createElement("h2", {}, "I'm h2 tag") 
*      ])
* );
* 
*/

const heading = React.createElement(
    "h1",
    { id: "heading", xyz: "abc" }, // give attributes to the tag
    "Hello World from React!"
);
const text = React.createElement(
    "h4",
    {id : "parent"},
    "Text from React!"
);

const container = React.createElement(
    "div",
    {id : "child"},
    heading, text
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(container); // This is how we render an Element


// JSX - is not HTML in Js. HTML-like or XML-like syntax
// here JSX is converting to React.createElement. Who converts - Babel transpiler.

const jsxHeading = ( 
    <h1 id="heading" className="head">
        Hello From React from JSX 🚀
    </h1> 
);

// React Components
/** 
* 1. Functional Components - New
* 2. Class Based Components - OLD Components now nobody uses this.
*/

// React Functional Component

// React Functional Components - just a normal javascript functions.
// React Functional component is an function which returns a piece of jsx code.
                                ( or )
// It return an react Element because jsx untimately returns react elemets.

const Title = () => {
    return (
        <h1 id="heading" className="head">
            Hello From React from JSX 🚀
        </h1>
    )
}

// React Functional Component
// This is called Component Composition - means composing two components together like below.

const HeadingComponent = () => {
    return  (
        <div id="container">
            <Title />
            <h1 id="functional" className="functional">
                Hello From React Functional Component
            </h1>
            <button>submit</button>
        </div>
    )
}

root.render(<HeadingComponent />); // this is How we Render an Component.

// passing to an prop to an function is same as passing arguments to a function.

/**
 * Topic - Config Driven UI 
 * That ur ui is basically driven by config 
 * where config(file) comes from - backend
 * 
 * */

// not using keys (not acceptable) <<<< index as key <<<<<<<<<< unique id (best practise)

// Conditional Rendering - rendering component based on the conditions like below
if (listOfResturants.length === 0){
    return <Shimmer />
}
