import React, {useEffect,useState} from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner'
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props)=>{
  const [articles,setArticles]=useState.apply([]);
  const [loading,setLoading]=useState.apply(true);
  const [page,setPage]=useState.apply(1);
  const [totalResults,setTotalResults]=useState.apply(0);

  const capitalize=(str)=> {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
  
  const updateNews=async()=>{
    props.setProgress(10);
    const url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=353fe5cff5aa47989a90fb89c1eb7aee&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true)
    let data=await fetch(url);
    props.setProgress(30);
    let parsedData=await data.json()
    props.setProgress(70);
    setArticles(parsedData.articles)
    setTotalResults(parsedData.totalResults)
    setLoading(false)
    props.setProgress(100);
    
  }

  useEffect(()=>{
    document.title=`${capitalize(props.category)} - NewsMonkey`
    updateNews();
    //eslint-disable-next-line
  },[])

  const fetchMoreData =async () => {
    const url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=353fe5cff5aa47989a90fb89c1eb7aee&page=${page+1}&pageSize=${props.pageSize}`;
    setPage(page+1);
    let data=await fetch(url);
    let parsedData=await data.json();
    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
  };
    return (
      <>
        <h1 className="text-center" style={{margin : '35px 0px', marginTop :'90px'}}>NewsMonkey - Top {capitalize(props.category)} Headlines</h1>
        {loading && <Spinner/>}
        <InfiniteScroll
          dataLength={articles?articles.length :0}
          next={fetchMoreData}
          hasMore={articles?articles.length :0=== totalResults}
          loader={<Spinner/>}
        >
        <div className="container">
          <div className="row my-3">
          {Array.isArray(articles) && articles.map((element)=>{
            return(
              <div className="col-md-4" key={element.url}>
                  <NewsItem title={element.title?element.title.slice(0,43):""} description={element.description?element.description.slice(0,88):""} imageUrl={element.urlToImage || null} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
              </div>
            );
          })}
          </div>
        </div>
        </InfiniteScroll>
        </>
    )
  }

News.defaultProps={
  country : "us",
  pageSize : 5
}
News.propTypes={
  name : PropTypes.string,
  pageSize : PropTypes.number,
  category : PropTypes.string,
}

export default News
