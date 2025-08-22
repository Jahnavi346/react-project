import { useState } from "react";
import ItemList from "./ItemList";

const RestaurentCategory = ({ data, showItems, setShowIndex }) => {

    // const handleOpen = (value) => {
    //     setShowIndex();
    // }

    return (
        <div>
            { data?.itemCards?.length && 
            <div className="mx-auto shadow-lg px-5 py-5 mb-5 flex justify-between" 
                    onClick={() => {
                        setShowIndex();
                    }}
                >
                <span className="font-bold text-lg">{data?.title} ({data?.itemCards?.length})</span>
                <span>⬇️</span>
            </div> }

            { showItems && <ItemList items={data.itemCards} /> }
            
        </div>
    );
};

export default RestaurentCategory;