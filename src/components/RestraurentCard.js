import { CDN_URL } from "../utils/constants"

const RestraurentCard = ({resData}) => {
    return (
        <div className="px-5 py-5 w-[280px] h-auto rounded overflow-hidden shadow-lg flex flex-col hover:bg-green-100">
            <img className="h-48 w-full object-cover" alt="Logo"
                src={CDN_URL + resData.cloudinaryImageId} />
            <div className="px-4 py-2 flex-1 flex flex-col justify-between">
                <h3 className="text-lg font-semibold">{resData.name}</h3>
                <h4 className="text-sm text-gray-600">{resData.cuisines.join(", ")}</h4>
                <h4 className="text-sm font-medium">{resData.avgRating} stars</h4>
                <h4 className="text-sm font-semibold">{resData.costForTwo}</h4>
                {/* <h4>{resData.sla.deliveryTime} minutes</h4> */}
            </div>
        </div>
    )
}

/**
 * Higher Order Component 
 * Higher Order Component is an funciton that takes a component inside and returns a component
 * input of the Higher Order Component is RestaurentCard = > and output is RestaurentCard With Offers.
 * Higher Order Components are pure functions means we didn't change the component directly we just enchance compoent
 *  */
 
export const withOffers = (RestaurentCard) => {
    return (props) => {
    const { resData } = props;
        return (
            <div className="relative">
                <h2 className="absolute top-2 left-2 bg-red-500 text-white text-sm font-semibold px-2 py-1 rounded">{resData?.aggregatedDiscountInfoV3?.header + " " + resData?.aggregatedDiscountInfoV3?.subHeader}</h2>
                <RestaurentCard {...props} />
            </div>  
        )
    }
}


export default RestraurentCard;