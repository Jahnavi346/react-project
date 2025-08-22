import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useSelector } from "react-redux";

const Header = () => {
    const [btnName, setBtnName] = useState("Login");
    const onlineStatus = useOnlineStatus();

    // sunscribing to the store using a selector
    const cartItems = useSelector((store) => store.cart.items);

    return (
        <div className="flex justify-between bg-green-100 shadow-lg">
            <div className="logo-container">
                <img className="w-32"
                src={LOGO_URL} alt="Logo" />
            </div>
            <div className="flex items-center">
                <ul className="flex p-4 m-4 space-x-8">
                    <li>
                        Online Status : {onlineStatus ? "✅" : "❌"}
                    </li>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                    <li><Link to="/grocery">Grocery</Link></li>
                    <li><Link to="/cart">Cart: 🛒 ({cartItems.length})</Link></li>
                    <li><button 
                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full"
                        onClick={() => {
                            btnName === "Login" ? setBtnName("Log Out") : 
                            setBtnName("Login")
                        }}
                    >
                        {btnName}
                    </button></li>
                </ul>
            </div>
        </div>
    )
}

export default Header;