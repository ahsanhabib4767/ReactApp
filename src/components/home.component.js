import React, { Component } from "react";

import UserService from "../services/user.service";
import "bootstrap/dist/css/bootstrap.min.css";
export default class Home extends Component {
  constructor(props) {
    super(props);

    this.state = {
      content: ""
    };
  }

  componentDidMount() {
    // UserService.getPublicContent().then(
    //   response => {
    //     this.setState({
    //       content: response.data
    //     });
    //   },
    //   error => {
    //     this.setState({
    //       content:
    //         (error.response && error.response.data) ||
    //         error.message ||
    //         error.toString()
    //     });
    //   }
    // );
  }

  render() {
    return (
      <div className="jumbotron">
   <div className="container">
        <h3 style={{ color: 'red' }}>ONE Bank</h3><h3>Islami Banking Pay Order System</h3>
       </div>
       </div>
    );
  }
}
