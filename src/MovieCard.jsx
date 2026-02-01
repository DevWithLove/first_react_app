import React from 'react'

const MovieCard = ({ movie }) => {
    console.log({movie});
    if (!movie) return null;
    return (
        <div className="movie">
            <div>
                <p>{movie.year}</p>
            </div>
            <div>
                <img src='https://placehold.co/400' alt={movie.name}></img>
            </div>
            <div>
                <span>{movie.pantone_value}</span>
                <h3>{movie.name}</h3>
            </div>
        </div>
    );
}

export default MovieCard;