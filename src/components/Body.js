import RestraurentCard, { withOffers } from "./RestraurentCard";
import resList from "../utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
    
    const [listOfResturants, setListOfResturants] = useState([]);
    const [filteredRestaurents, setFilteredRestaurents] = useState([]);
    const [searchText, setSearchText] = useState("");
    const RestaurantCardOffers = withOffers(RestraurentCard);

    const filteredList = () => {
        const filteredData = listOfResturants.filter((res) => res.info.avgRating > 4);
        setFilteredRestaurents(filteredData)
    }

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        const data = await fetch(
            "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.4399189&lng=78.3952909&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        );

        const json = await data.json();

        setListOfResturants(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurents(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    const onClickSearch = () => {
        const searchData = listOfResturants.filter((res) => ((res.info.name).toLowerCase()).includes(searchText.toLowerCase()))
        if (searchData.length) {
            setFilteredRestaurents(searchData);
        } else {
            setFilteredRestaurents(listOfResturants);
        }
    }

    const onEnterSearchText = (value) => {
        if (value) {
            setSearchText(value);
            onClickSearch();
        } else {
            setSearchText("");
            setFilteredRestaurents(listOfResturants)
        }
    }
    const onlineStatus = useOnlineStatus();

    if (onlineStatus === false) return (
        <h2>
            Looks like you're offline!! Please check your internet connection
        </h2>
    )

    return (
        filteredRestaurents.length === 0 ? (
            <Shimmer />
        ) : (
            <div className="body">
                <div className="flex p-4 m-4 space-x-3">
                    <input
                        className="w-1/2 bg-transparent placeholder:text-green-600 text-green-700 text-sm border border-green-500 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-green-500 hover:border-green-300 shadow-sm focus:shadow"
                        type="text" id="restaurent-search" 
                        placeholder="Search the restaurent" 
                        value={searchText} 
                        onChange={(e) => {
                            onEnterSearchText(e.target.value)
                        }}
                    ></input>
                    <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full"
                        onClick={onClickSearch}
                    >
                        Search
                    </button>
                    <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full"
                     onClick={filteredList}
                    >
                        Top Rated Restaurants
                    </button> 
                </div>
                <div className="flex flex-wrap">
                    { filteredRestaurents?.map((restaurent) => (
                        <Link key={restaurent.info.id} to= { "/restaurents/" + restaurent.info.id }>
                            {
                                restaurent?.info?.aggregatedDiscountInfoV3 ? (
                                    <RestaurantCardOffers resData={restaurent.info} />
                                 ) : (
                                    <RestraurentCard resData={restaurent.info} />
                                 )
                            }
                        </Link>
                    ))}
                </div>
            </div>
        )
    )
}

export default Body;