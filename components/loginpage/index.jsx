import { Component } from "react";

class LoginPage extends Component {
    constructor(props) {
        super(props);

        this.state = {
            username: '',
            password: ''
        }
    }

    render() {
        return (
            <div>
                <input type="text" placeholder="login" />
                <input type="text" placeholder="password" />
            </div>
        )
    }
}

export default LoginPage;