import React, { useState } from "react";
import { movies } from "./data"; // Importing the movie array from data.js

const Movies = () => {
  // Step 1: Initialize state with the full movie list
  const [movieList, setMovieList] = useState(movies);

  // Step 2: Function to filter movies by category
  const filterByCategory = (cat) => {
    const filteredData = movies.filter((movie) => movie.category === cat);
    setMovieList(filteredData);
  };

  return (
    <>
      {/* Step 3: Category Filter Buttons Section */}
      <div className="text-center my-3" style={{ width: "1300px", margin: "auto" }}>
        <button
          onClick={() => setMovieList(movies)}
          className="btn btn-outline-info mx-3"
        >
          All
        </button>
        <button
          onClick={() => filterByCategory("Action")}
          className="btn btn-outline-primary mx-3"
        >
          Action
        </button>
        <button
          onClick={() => filterByCategory("Thriller")}
          className="btn btn-outline-light mx-3"
        >
          Thriller
        </button>
        <button
          onClick={() => filterByCategory("Animation")}
          className="btn btn-outline-info mx-3"
        >
          Animation
        </button>
        <button
          onClick={() => filterByCategory("Horror")}
          className="btn btn-outline-warning mx-3"
        >
          Horror
        </button>
        <button
          onClick={() => filterByCategory("Drama")}
          className="btn btn-outline-info mx-3"
        >
          Drama
        </button>
        <button
          onClick={() => filterByCategory("Sci-Fi")}
          className="btn btn-outline-primary mx-3"
        >
          Sci-Fi
        </button>
      </div>

      {/* Step 4: Movie Display Grid */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2rem",
          textAlign: "center",
          width: "1300px",
          margin: "auto",
          marginTop: "1.5rem",
        }}
      >
        {movieList.map((data) => (
          <div key={data.id} style={{ width: "280px" }}>
            {/* The "hover_effect" class is defined in index.css */}
            <div className="hover_effect">
              <img
                src={data.poster_path}
                alt={data.title}
                style={{
                  width: "200px",
                  height: "280px",
                  borderRadius: "10px",
                  border: "1px solid yellow",
                }}
              />
            </div>
            <h5 className="mt-2">{data.title}</h5>
            <p>{data.release_date}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Movies;