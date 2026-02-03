import React, { useState } from "react";
import styled from "styled-components";
import { movies } from "../data/movies";
import MovieItem from "./MovieItem";

const Home = styled.div`
  min-height: 100vh;
  width: 100%;
  padding: 24px 84px 48px;
  background: #192026;
  color: #ffffff;
  box-sizing: border-box;
`;

const Navbar = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 40px;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 150px;
`;

const Logo = styled.h1`
  margin: 0;
  font-weight: 700;
  font-size: 28px;
  line-height: 32px;
  letter-spacing: 0.08em;
  color: #ffffff;
`;

const HomeLink = styled.p`
  margin: 0;
  font-weight: 400;
  font-size: 16px;
  line-height: 32px;
  letter-spacing: 0.06em;
  color: #868686;
`;

const ListAnimeLink = styled.p`
  margin: 0;
  font-weight: 400;
  font-size: 16px;
  line-height: 32px;
  letter-spacing: 0.06em;
  color: #868686;
`;

const SearchBar = styled.input`
  justify-self: end;
  width: 260px;
  height: 40px;
  padding: 0 16px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  border-radius: 999px;
  border: 1px solid rgba(134, 134, 134, 0.2);
  outline: none;
  background: #47505c;
  color: #ffffff;
  box-sizing: border-box;

  ::placeholder {
    font-family: "Poppins", sans-serif;
    color: #868686;
  }
`;

const ExplorerSection = styled.section`
  margin: 32px 0 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ExploreTitle = styled.h2`
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  line-height: 28px;
  color: #ffffff;
`;

const ExploreSubtitle = styled.p`
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 20px;
  color: #868686;
`;

const Banner = styled.div`
  background-image: linear-gradient(
      90deg,
      rgba(25, 32, 38, 0.9) 0%,
      rgba(25, 32, 38, 0.55) 55%,
      rgba(25, 32, 38, 0.15) 100%
    ),
    url(${(props) => props.bgimage});
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  height: 320px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  padding: 28px 32px;
  border-radius: 16px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.35);
`;

const Title = styled.h2`
  margin: 0 0 10px;
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
`;

const Description = styled.p`
  margin: 0;
  max-width: 520px;
  font-size: 14px;
  line-height: 20px;
  color: #e9e2e2;
`;

const SectionTitle = styled.h2`
  margin: 24px 0 16px;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: #ffffff;
`;

const NewRelease = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 24px;
`;

const MainPage = () => {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <Home>
      <Navbar>
        <Logo>Anonime</Logo>
        <NavLinks>
          <HomeLink>Home</HomeLink>
          <ListAnimeLink>List Anime</ListAnimeLink>
        </NavLinks>
        <SearchBar type="text" placeholder="Search anime or movie" />
      </Navbar>
      <ExplorerSection>
        <ExploreTitle>Explore</ExploreTitle>
        <ExploreSubtitle>What are you gonna watch today ?</ExploreSubtitle>
        <Banner bgimage={selectedMovie.image}>
          <Title>{selectedMovie.movieName}</Title>
          <Description>{selectedMovie.description}</Description>
        </Banner>
      </ExplorerSection>
      <div>
        <SectionTitle>New Release</SectionTitle>
        <NewRelease>
          {movies.map((movie) => (
            <MovieItem
              key={movie.id}
              movie={movie}
              onClick={handleMovieClick}
            />
          ))}
        </NewRelease>
      </div>
    </Home>
  );
};

export default MainPage;
