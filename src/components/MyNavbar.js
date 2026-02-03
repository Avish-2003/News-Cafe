import React, { Component } from 'react'
import { Link } from 'react-router-dom'

export default class MyNavbar extends Component {
  render() {
    return (
      <nav className="navbar navbar-expand-lg bg-dark sticky-top" data-bs-theme="dark" >
        <div className="container-fluid">
          <Link className="navbar-brand" to="/general">
            <strong>NewsCafe ☕</strong>
          </Link>


          <button className="navbar-toggler" type="button"
            data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <Link className="nav-link" to="/general">Home</Link>
              <Link className="nav-link" to="/business">Business</Link>
              <Link className="nav-link" to="/entertainment">Entertainment</Link>
              <Link className="nav-link" to="/sports">Sports</Link>
              <Link className="nav-link" to="/science">Science</Link>
              <Link className="nav-link" to="/health">Health</Link>
              <Link className="nav-link" to="/technology">Technology</Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }
}
