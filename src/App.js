import React from 'react';
import { useEffect, useState } from 'react';
import './App.css';
import SearchIcon from './search.svg';
import MovieCard from './MovieCard';

// "http://www.omdbapi.com?apikey=032e2d7"
const API_URL = "https://reqres.in/api/users"

const App = () => {

    const [moives, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState('')

    const searchMoives = async (title) => {
        const response = await fetch(`${API_URL}&s=${title}`, {
            method: "GET",
            headers: {
                'x-api-key': 'reqres_d52e01c604184d6c9af88f56c8cf455a'
            }
        });

        const data = await response.json();
        setMovies(data.data);
        // <MovieCard movie1={moives[0]}/>
        // console.log(data.data[0]);
    }

    useEffect(() => {
        searchMoives(searchTerm);
    }, []);

    return (
        <div className='app'>
            <h1>MovieLand</h1>
            <div className="search">
                <input
                    placeholder='Search for movies'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value) }
                />
                <img
                    src={SearchIcon}
                    alt='search'
                    onClick={() => {
                        console.log({searchTerm});
                        searchMoives(searchTerm)
                    }}
                />
            </div>
            {
                moives.length > 0
                    ? (
                        <div className="container">
                            {
                                moives.map((moive) => (
                                    <MovieCard movie={moive} />
                                ))
                            }
                        </div>
                    ) : (
                        <div className='empty'>
                            <h2>No Moives found</h2>
                        </div>
                    )
            }

        </div>
    );
}

export default App;