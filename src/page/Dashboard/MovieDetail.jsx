import React from "react";
import styled from "styled-components";
import { IoIosCloseCircle } from "react-icons/io";
import { FaStarHalf } from "react-icons/fa6";
import { useParams, useNavigate } from "react-router-dom";
import {
  toptrending,
  toprating,
  popular,
  seriesData,
} from "../../components/movie_data_full";

// Group all your movie datasets
const datasets = {
  toptrending,
  toprating,
  popular,
  seriesData,
};

const MovieDetail = () => {
  const { section, index } = useParams(); // get URL params
  const navigate = useNavigate();

  // Get dataset based on section
  const data = datasets[section] || [];
  // Get single movie by index
  const movie = data[Number(index)];

  if (!movie) return <h2 style={{ color: "red" }}>Movie not found</h2>;

  return (
    <Container>
      <img src={movie.image} alt={movie.title} />
      <Wrapper>
        <Icon onClick={() => navigate(-1)}>
          <IoIosCloseCircle size={35} color="#fff" />
        </Icon>

        <h1>{movie.title}</h1>

        <Holder>
          <h3>{movie.year}</h3>
          <p style={{ marginLeft: "20px" }}>•</p>
          <h3 style={{ marginLeft: "20px" }}>2h 35m</h3>
          <div
            style={{
              marginLeft: "30px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <FaStarHalf color="yellow" size={20} />
            <h3>{movie.rating}</h3>
          </div>
        </Holder>
      </Wrapper>
    </Container>
  );
};

export default MovieDetail;

const Holder = styled.div`
  display: flex;
  align-items: center;
  margin-top: 12px;
  p {
    color: #fff;
  }
  h3 {
    color: #fff;
    font-weight: 600;
    font-size: 18px;
  }
`;

const Icon = styled.div`
  position: absolute;
  right: 30px;
  top: 30px;
  cursor: pointer;
`;

const Wrapper = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: #000000a2;
  display: flex;
  padding-bottom: 20px;
  padding-left: 20px;
  flex-direction: column;
  justify-content: flex-end;

  h1 {
    font-size: 45px;
    color: #fff;
    font-family: "Pacifico", cursive;
    font-weight: 700;
  }
`;

const Container = styled.div`
  width: 100%;
  height: 80vh;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
