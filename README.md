# React Application 🚀


# parcel
- Dev Build
- Local Server
- HMR = Hot Module Replacement
- File Watching Algorithm - Written in C++
- Caching - Faster Builds
- Image Optimization
- Minification
- Bundling
- Compress
- Consistent Hashing
- Code Splitting
- Differential Bunling - support older browsers
- Error Handling



# Namaste Food
/**
 * Header
 * - Logo
 * - Nav Items
 * Body
 * - Search
 * - Restraurent Container
 *  - Restraurent card
 *     - Image
 *    - Info - Name, Rating, Address
 * Footer
 * - CopyRight
 * - Social Links
 * - Address
 * - Contact
 */

 Two types of Export/Import

 - Default Export/Import

 export default Component;
 import Component from "path"

 - Named Export/Import

 export const Component
 import { Component } from "path";


 # React Hooks
 (Normal JavaScript utility Functions)
 - useState() - Superpowerful State React Variables
    - useState why we call state means it maintain the state of the variable
    - Local state variable by react - const [listOfResturants] = useState();
    - Normal js variable - let listOfResturants 
    - Whenever a state variable updates react will re renders the component
 - useEffect()
   - use effect is called after the component renders.
   - if we give dependency array - it only called when the dependency changes.


 # Why react is fast
 - because it does the efficient DOM manupulation.
 - with virtual DOM.
 - virtual DOM is an representation of Actual DOM.
 - React has diff algorithm so it checks the difference between nodes and updates the Actual DOM.

 
 # router configuration
- configuration means an information that need to call on a specific route path.


# Single Page Application
- Its just the single component where the components interchange happens.
- This allows users to interact with the app without reloading the entire page.
- In traditional approach uses anchor tag for navigation then entire page will reloads. now react doesnot do that.


# 2 types Routing in web apps
- Client side Routing - it loads from the frontend side.
- Server Side Routing - u make an api call and page is coming from server side


# Functional Componets
- React Functional Components - just a normal javascript functions.
- React Functional component is an function which returns a piece of jsx code.
- It return an react Element because jsx untimately returns react elemets.


# Class Based Components
- Its a normal javascript class that extends React.Component which has a render method that just return a piece of jsx code.
- why we use super(props) in constructor
- it ensures that the parent class's constructor is executed before the child class's properties and methods are initialized



# why we make api calls in use Effect
- because in react we render the ui once instead of waiting of api then make api call and get the data then render the component with api data.
- in class based compoent we use componentDidMount() to make api calls.
- beacause useEffect and componentDidMount calls after the component renders.



# Chunking
# Code Splitting
# Lazy Loading
# Dynamic Bundling
--- using above practices we can make our app easier.
-- using these we can make more small bundlers not only one javascript file.



# Higher Order Compoent
- Higher Order Component is an funciton that takes a component inside and returns a component.
- at of the day it is just normal javascript function.
- Higher Order Components basically takes an component as an input and enhances(modify / add some functionality to component) the component and returns back.


# unControlled Component
- if any component is controlled by own state that is uncontrolled component.


# controlled compoenent
- if parent is controlled the child compoenent then that is called controlled component.
based on the condition/ flag passed by parent controlling the child then component is controlled component.


# Redux
- Redux is used to manage state of the application.
- Redux is not only library which is used to manage state but there is another library called Zustand.
- Redux is like a very big object it is accessable to all componenets.
- we have slices in redux store - slice is an small portion of redux store.
- logical particians are slices.
- when click on item how we can add to cart which is there in redux store.

# write Data to redux store.
- when click on item it dispatch() action - after dispatch action it will call a funciton(known as reducer()) and that function modifies the cart.

# how we can read from redux.
-  we use something called as selector.
- using selector we can read data from the slice of the redux.
- when we selector then the phenomena is callsed subscribing to the store.
- if we subscribes the store then if redux store updates then react automatically updates the data.

- click ---> dispatch (action) ---> reducer ----> updates the slice of the redux store.
                                                        |
    updates the ui    <----------   subscribe     <-----|
                                    using  selector
# installation
- Install @reduxjs/toolkit and react-redux 
- Build our store
- connect our store to ur app
- slice (cartSlice).
- dispatch (action).
- Selector.



# Types of testing (developer)
- Unit Testing - ur testing an one unit or component in isolation is called unit testing.
- Integration Testing - Integration testing is a software testing process that assesses how well the components of an application work together
- End to End Testing - e2e Testing - We will test from start to end of the application.(from user lands to user exists).


- React Testing Library uses jest Javasript Testing Frame work inside.

# Setting up Testing in ur APP.
- Install React Testing Library.
- Installed jest.
- Installed Babel dependencies.
- Configure Parcel Config file to disable default babel traspilation.
- Jest configuration




