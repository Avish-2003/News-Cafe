import './App.css';
import React, { Component } from 'react'
import MyNavbar from './components/MyNavbar';
import News from './components/News';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';

export default class App extends Component {
  state = {
    progress: 0
  }

  setProgress = (progress) => {
    this.setState({ progress: progress })
  }

  render() {
    return (
      <>
        <Router>
          <MyNavbar />
          <LoadingBar color='red' progress={this.state.progress} height={3} />

          <Routes>
            {/* Redirect HOME */}
            <Route path="/" element={<Navigate to="/general" />} />

            <Route path="/general" element={<News setProgress={this.setProgress} key="general" pageSize={6} country="us" category="general" />} />
            <Route path="/business" element={<News setProgress={this.setProgress} key="business" pageSize={6} country="us" category="business" />} />
            <Route path="/entertainment" element={<News setProgress={this.setProgress} key="entertainment" pageSize={6} country="us" category="entertainment" />} />
            <Route path="/sports" element={<News setProgress={this.setProgress} key="sports" pageSize={6} country="us" category="sports" />} />
            <Route path="/science" element={<News setProgress={this.setProgress} key="science" pageSize={6} country="us" category="science" />} />
            <Route path="/health" element={<News setProgress={this.setProgress} key="health" pageSize={6} country="us" category="health" />} />
            <Route path="/technology" element={<News setProgress={this.setProgress} key="technology" pageSize={6} country="us" category="technology" />} />
          </Routes>
        </Router>
      </>
    );
  }
}
