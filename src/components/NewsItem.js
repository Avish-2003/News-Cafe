import React, { Component } from 'react'

export default class NewsItem extends Component {
  render() {
    let { title, description, imgUrl, newsUrl, author, date, source } = this.props;
    return (
      <>
        <div className='my-3'>
          <div class="card">
            <div styles={{
              display: 'flex',
              justifyContent: `flex-end`,
              position: 'absolute',
              right: '0'
            }}>
              <span
                className="badge rounded-pill bg-danger"
              >
                {source}
              </span></div>
            <img src={imgUrl} class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">{title}...</h5>
              <p class="card-text">{description}...</p>
              <a href={newsUrl} target="_blank" class="btn btn-sm btn-dark">Read More</a>
              <p class="card-text"><small class="text-body-secondary">By {author ? author : "Unknown"} on {new Date(date).toGMTString()}</small></p>
            </div>
          </div>
        </div>
      </>
    )
  }
}
