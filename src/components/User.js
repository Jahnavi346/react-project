import { useState } from "react";

const User = ({name}) => {
    const [count, setCount] = useState(0);

    return (
        <div className="user-card">
            <h2>Name: Functional Component</h2>
            <h2>Count: {count}</h2>
            <h2>{name}</h2>
            <h3>Location: Hyderabad</h3>
            <h4>Contact: @jahnavinaidu1202@gmail.com</h4>
        </div>
    )
}

export default User;