import React, { useState } from "react";
import { useEffect } from "react";
import Shimmer from "./Shimmer";
import { MENU_API, MENU_IMG } from "../utils/constants";
import { useParams } from "react-router-dom";
import RestaurentCategory from "./RestaurentCategory";

const RestaurentMenu = () => {

    const [resInfo, setResInfo] = useState(null);
    const { resId } = useParams();
    const [showIndex, setShowIndex] = useState(null);

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        const data = await fetch( MENU_API + resId );
        const json = await data.json();
        setResInfo(json.data)
    }

    if (resInfo === null) {
        return <Shimmer />
    }
 
    const { name, cuisines, costForTwoMessage, avgRating, areaName, sla } = 
        resInfo?.cards[2]?.card?.card?.info

    const categories = 
        resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
            (card) =>
             card.card?.["card"]?.["@type"].includes("ItemCategory")
        );

    return (
        <div className="w-6/12 mx-auto">
            <div className="shadow-lg px-5 py-5 mb-5">
                <h1 className="font-bold my-4 mx-2 text-2xl">{name}</h1>
                <p className="font-semibold my-4 mx-2 text-lg">
                    ⭐
                    <span className="font-bold text-xl">{avgRating}</span>
                    <span className="px-5 font-semibold text-xl">{costForTwoMessage}</span>
                </p>
                <p className="font-semibold my-4 mx-2 text-lg text-orange-500">
                    {cuisines.join(" , ")}
                </p>
                <p className="font-normal text-sm my-4 mx-2">
                    <span className="font-bold text-sm mx-4">Outlet</span>{areaName}
                    <span className="font-semibold text-base my-4 mx-2">{sla?.slaString}</span>
                </p>
            </div>
            {/* categories accordions */}
            {categories.map((category, index) => (
                <RestaurentCategory 
                    key={category?.card?.card?.title}
                    data={category?.card?.card}
                    showItems={index === showIndex ? true: false}
                    setShowIndex={() =>{
                        setShowIndex(((prevIndex) => (prevIndex === index ? null : index)));
                    }}
                />
            ))}
        </div>
    )
}

export default RestaurentMenu;