import User from "./User";
import UserClass from "./UserClass";

const About = () => {
    return (
        <div className="w-full flex-1 flex-col justify-between py-6 px-6">
            <h2 className="mb-5 text-lg font-medium">About Component Rendered</h2>
            <UserClass name={"Jahnavi Disamcharla"}/>
        </div>
    )
}

export default About;