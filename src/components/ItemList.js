import { MENU_IMG } from "../utils/constants";
import { addToCart } from "../utils/cartSlice";
import { useDispatch } from "react-redux";

const ItemList = ({ items }) => {

    const dispatch  = useDispatch();

    const addItemToCart = (item) => {
        dispatch(addToCart(item));
    }

    return (
        <div>   
            {items.map((item) => (
                <div className="mx-auto shadow-lg flex px-5 py-5 text-left" key={item?.card?.info?.id}>
                    <div className="w-9/12">
                        <h2 className="text-lg font-bold">{item?.card?.info?.name}</h2>
                        <p className="text-lg font-semibold">₹ {((item?.card?.info?.price || item?.card?.info?.defaultPrice) / 100)}</p>
                        <p>
                            {item?.card?.info?.description}
                        </p>
                    </div>
                    <div className="w-4/12 p-4">
                        <div className="absolute">
                            <button className="p-2 mx-16 my-24 bg-green-500 text-white font-semibold rounded"
                                onClick={() => addItemToCart(item)}>
                                Add +
                            </button>
                        </div>
                        <img className="w-full"
                            src={MENU_IMG + item?.card?.info?.imageId} 
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ItemList;