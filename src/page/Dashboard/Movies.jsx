import React from "react";
import styled from "styled-components";
import { Carousel } from "antd";
import { FaStar } from "react-icons/fa6";
import { movieData } from "../../components/movie_data_full";
import TopRating from "./TopRating";
import Toptrending from "./Toptrending";
import Popular from "./Popular";
import SeriesData from "./Seriesdata";

const Movies = () => {
  return (
    <>
      <Container>
        <h2>Movie Data</h2>

        <Carousel autoplay={{ dotDuration: true }} autoplaySpeed={2000}>
          {movieData.map((item, index) => (
            <CarouseHolder key={index}>
              <Wrapper>
                <img src={item.image} alt="" />
                <Blur>
                  <Downholder>
                    <h1>{item.title} .</h1>
                    <Hold>
                      <p>{item.year} .</p>
                      <p>
                        <FaStar
                          size={18}
                          color="yellow"
                          style={{ marginRight: "10px" }}
                        />
                        {item.rating} .
                      </p>
                      <p>{item.genre}</p>
                    </Hold>
                  </Downholder>
                </Blur>
              </Wrapper>
            </CarouseHolder>
          ))}
        </Carousel>
      </Container>

      <TopRating />
      <Toptrending />
      <Popular />
      <SeriesData />
    </>
  );
};

export default Movies;
const Hold = styled.div`
  display: flex;
  align-items: center;
`;
const Downholder = styled.div`
  width: 50%;
  display: flex;
  margin-left: 20px;
  margin-bottom: 20px;
  /* align-items: center; */
  flex-direction: column;
  p {
    font-size: 17px;
    font-weight: 600;
    color: #fff;
    margin-right: 12px;
  }

  h1 {
    font-size: 38px;
    font-weight: 700;
    color: #fff;
    font-family: "Pacifico", cursive;
  }
`;
const Blur = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: #00000071;
  align-items: flex-end;
  display: flex;
`;
const Wrapper = styled.div`
  width: 100%;
  height: 500px;
  position: relative;
  background-color: #000;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;
const CarouseHolder = styled.div`
  height: "450px";
  color: "#fff";
  width: 100%;
  width: 100%;
  background-color: "#364d79";
  overflow: hidden;
  border-radius: 15px;
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;

  h2 {
    font-size: 20px;
    font-weight: 500;
    margin-bottom: 20px;
  }
`;
