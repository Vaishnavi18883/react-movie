import React from "react";
import './moviecard.css';


const MovieCard = ((props)=>{
    return(
        <div>
            
        <div className="main">
            
         <div className="parentcard">
            <div className="card">
            <img src={props.imgURL}/>
            <p>{props.moviename }</p>
            <p>{props.moviedate}</p>
            </div>
            </div>
        </div>
        </div>
    )
})
export default MovieCard