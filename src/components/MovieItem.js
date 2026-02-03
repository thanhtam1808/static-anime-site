import React from "react";
import styled from "styled-components";

const MovieCard = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: pointer;
`;

const MovieImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.35);
`;

const MovieTitle = styled.h3`
  margin: 2px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
`;

const MovieEpisode = styled.p`
  margin: 0;
  font-size: 12px;
  color: #868686;
`;

const MovieItem = ({ movie, onClick }) => (
  <MovieCard onClick={() => onClick(movie)}>
    <MovieImage src={movie.image} alt={movie.movieName} />
    <MovieTitle>{movie.movieName}</MovieTitle>
    <MovieEpisode>Episode {movie.episode}</MovieEpisode>
  </MovieCard>
);

export default MovieItem;
