import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';


function ViewDetails() {

  const { imdbID } = useParams();

  const navigate = useNavigate();

  const [movieDetails, setMovieDetails] = useState(null);

  useEffect( () => {
    const fetchMovieDetails = async () => {
    try {
        let apiPath = `http://www.omdbapi.com/?apikey=d7cf1d70&i=${imdbID}`
        let response = await axios.get(apiPath)
        console.log(response.data)
        setMovieDetails(response.data)
    } catch (e) {
      setMovieDetails(null);
      console.error("Error fetching movie details:", e)
      alert("Failed to fetch movie details. Please try again later.")
    }
  }
      fetchMovieDetails()
    }, [])



  return (
    <div className="container bg-dark text-white p-4">
      <div className="row justify-content-center mt-5">
        {
        movieDetails !== null &&
        <div className='row'>
          <div className='col-md-4 text-center'>
            <img src={movieDetails.Poster} alt={movieDetails.Title} />
          </div>
          <div className='col-md-8'>
            <h2>{movieDetails.Title}</h2>
            <p><strong>Year:</strong> {movieDetails.Year}</p>
            <p><strong>Rated:</strong> {movieDetails.Rated}</p>
            <p><strong>Released:</strong> {movieDetails.Released}</p>
            <p><strong>Runtime:</strong> {movieDetails.Runtime}</p>
            <p><strong>Genre:</strong> {movieDetails.Genre}</p>
            <p><strong>Director:</strong> {movieDetails.Director}</p>
            <p><strong>Writer:</strong> {movieDetails.Writer}</p>
            <p><strong>Actors:</strong> {movieDetails.Actors}</p>
            <p><strong>Plot:</strong> {movieDetails.Plot}</p>
            <p><strong>Language:</strong> {movieDetails.Language}</p>
            <p><strong>Country:</strong> {movieDetails.Country}</p>
            <p><strong>Awards:</strong> {movieDetails.Awards}</p>
          </div>
        </div>
        }
      </div>
      <div className="row mt-3">
        <div className="col-md-12 text-center">
          <a href="#" onClick={(e) =>{e.preventDefault();
            navigate(-1);}} className="btn btn-secondary">Back to Search</a>
        </div>
      </div>
    </div>
  )
}

export default ViewDetails