
import React from 'react';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import MoviesData from './components/MoviesData.js';

const App = (() =>{
  console.log(MoviesData[0]);
  return( 
    <div>
      <Header/>
      <h2 >Trending Movies</h2>
    <div className='parentcard'>
      {
      
        MoviesData.map((ele,index,arr)=>{
          return(
            <MovieCard
            imgURL = {ele.MovieURL }
            moviename = {ele.MovieName}
            moviedate = {ele.MovieReleaseAt}
            
            />
          )
        })
        }
      
    </div>
    </div>
  )
})


export default App;
