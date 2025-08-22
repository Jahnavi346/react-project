import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import ItemList from "./ItemList";
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
    const [cartTotal, setCartTotal] = useState(0);

    const cartItems = useSelector((store) => store.cart.items);
    const dispatch = useDispatch();
    
    const calculateCartTotal = () => {
        if (cartItems.length) {
            const total = cartItems.reduce((acc, item) => {
                const price = (item?.card?.info?.price || item?.card?.info?.defaultPrice || 0) / 100;
                return acc + price; 
            }, 0);
            setCartTotal(total);
        }
    }

    useEffect(() => {
        calculateCartTotal()
    }, [])

    const handleClearCart = () => {
        dispatch(clearCart())
    }

    return (
        <div>
            { cartItems.length ? 
                <div className="w-6/12 mx-auto">
                    <div className="flex py-5 px-5 justify-between">
                        <h2>Total Cost: {cartTotal}</h2>
                        <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full"
                            onClick={() => handleClearCart()}>
                                Clear Cart
                        </button>
                    </div>
                    <ItemList items={cartItems}/>
                </div>
             : <div className="text-center px-5 py-5">
                    <h2 className="text-lg font-semibold">Your cart is empty. please add items to cart !!</h2>
                </div>
            }
        </div>
    )
}

export default Cart;