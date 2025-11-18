import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { Link } from 'react-router-dom';

function App() {

  //http://www.omdbapi.com/?apikey=d7cf1d70 
  
  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState([])

  const searchMovies = async() => {
    try {
      let apiPath = `http://www.omdbapi.com/?apikey=d7cf1d70&s=${search}`
      let response = await axios.get(apiPath)
      console.log(response.data)
      setMovies([...response.data.Search])
    } catch (e) {
      console.error("Error fetching data:", e)
      alert("Failed to fetch movies. Please try again later.")
    }
  }

  return (
      <div className="container bg-secondary-subtle">
        <div className="row mt-5">
          <div className="col-md-7">
            <h1>Movies Search</h1>
          </div>
          <div className='card .bg-secondary-subtle'>
            <div className='card-body'>
              <input type="text" className="form-control" placeholder="Search for a movie..."  onChange={e => setSearch(e.target.value)}/>
            </div>
            <div className='card-body'>
              <button className="btn btn-primary mb-2" onClick={e => searchMovies()}>Search</button>
            </div>
          </div>
          {movies.map((movie) => (
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <img src={movie.Poster} className="card-img-top" alt={movie.Title} />
                <div className="card-body">
                  <Link to={'veiw/'+ movie.imdbID}><h5 className="card-title">{movie.Title}</h5></Link>
                  <p className="card-text">Year: {movie.Year}</p>
                  <p className="card-text">Type: {movie.Type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
  )
}

export default App
