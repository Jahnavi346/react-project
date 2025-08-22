import React from "react";

class UserClass extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            count: 0,
            userInfo: {
                login: "Dummy",
                url: "Not Provided",
                avatar_url: "Dummy URL"

            }
        }
    }

   async componentDidMount () {
        const data = await fetch("https://api.github.com/users/jahnavi346");
        const json = await data.json();
        this.setState({
            userInfo : json
        })
    }

    render() {
        // const { name } = this.props;
        const { count } = this.state;
        const { login, url, avatar_url } = this.state.userInfo;
        return (
            <div className="max-w-lg rounded overflow-hidden shadow-lg flex flex-col bg-gray-100 px-5 py-5">
                <h2 className="text-lg font-semibold">Class Based Component</h2>
                <div className="flex mb-5 py-5">
                    <button className="bg-gray-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full" onClick={() => {

                        // NEVER UPDATE STATE VARIABLES DIRECTLY.
                        this.setState({
                            count: this.state.count + 1
                        })

                    }}
                    >
                        Increment Count
                    </button>
                    <h2 style={{margin:"10px"}}>Count: {count}</h2>
                </div>
                <div className="flex-1 flex-col justify-between">
                    <img className="w-20" src={avatar_url}></img>
                    <h2>Name: {login}</h2>
                    <h3>github URL: {url}</h3>
                    <h4>Contact: @jahnavinaidu1202@gmail.com</h4>
                </div>
            </div>
        )
    }
}

export default UserClass;