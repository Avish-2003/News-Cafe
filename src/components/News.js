import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner'
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';

export default class News extends Component {

  constructor() {
    super();
    this.state = {
      article: [],
      loading: true,
      page: 1,
      totalresult: 0
    };
  }

  static defaultProps = {
    country: 'in',
    pageSize: 8,
    category: 'general',
  }

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  }

  async UpdateNews() {
    this.props.setProgress(10);
    this.setState({ loading: true });

    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=3f9d671ad8574af1b08b9ab406f78614&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    this.props.setProgress(30);
    let newdata = await data.json();
this.props.setProgress(70);
    this.setState({
      article: newdata.articles,
      totalresult: newdata.totalResults,
      loading: false,
       
    });
    this.props.setProgress(100);
  }

  async componentDidMount() {
    await this.UpdateNews();
  }

  fetchMoreData = async () => {
    const nextPage = this.state.page + 1;

    // Stop fetching if last page reached
    if (nextPage > Math.ceil(this.state.totalresult / this.props.pageSize)) return;

    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=3f9d671ad8574af1b08b9ab406f78614&page=${nextPage}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let newdata = await data.json();

    this.setState({
      article: this.state.article.concat(newdata.articles),
      totalresult: newdata.totalResults,
      page: nextPage,
      loading: false
    });
  };

  render() {
    return (
      <>
        <h2 className='text-center' style={{ margin: '40px 0px' }}>
          NewsCafe ☕ | Breaking news, no caffeine crash.
        </h2>

        {/* Show spinner only if loading AND no articles yet */}
        {this.state.loading && this.state.article.length === 0 && <Spinner />}

        <InfiniteScroll
          dataLength={this.state.article.length}
          next={this.fetchMoreData}
          hasMore={this.state.article.length < this.state.totalresult} // strictly less than
          loader={<Spinner />}
        >
          <div className='container my-3'>
            <div className='row'>
              {this.state.article.map((element) => (
                <div className="col-md-4" key={element.url}>
                  <NewsItem
                    title={element.title ? element.title.slice(0, 45) : ""}
                    description={element.description ? element.description.slice(0, 88) : ""}
                    imgUrl={element.urlToImage || "https://via.placeholder.com/300x200?text=No+Image"}
                    newsUrl={element.url}
                    author={element.author || "Unknown"} // prevent crash if null
                    date={element.publishedAt}
                    source={element.source ? element.source.name : "Unknown"} // prevent crash if null
                  />
                </div>
              ))}
            </div>
          </div>
        </InfiniteScroll>

        {/* <div className='container d-flex justify-content-between'>
          <button
            disabled={this.state.page <= 1}
            className="btn btn-dark"
            onClick={this.handleprevclick}
          >
            &larr; Previous
          </button>

          <button
            disabled={this.state.page >= Math.ceil(this.state.totalresult / this.props.pageSize)}
            className="btn btn-dark"
            onClick={this.handlenextclick}
          >
            Next &rarr;
          </button>
        </div> */}
      </>
    );
  }
}
