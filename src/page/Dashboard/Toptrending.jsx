import React from "react";
import styled from "styled-components";
import { FaStar } from "react-icons/fa6";
import { toptrending } from "../../components/movie_data_full";
import { Link } from "react-router-dom";

const Toptrending = () => {
  return (
    <Container>
      <h2>Top Trending</h2>

      <Wrapper>
        {toptrending.map((item, index) => (
          <Link key={index} to={`/E-Moive/movie/toptrending/${index}`}>
            <Card>
              <img src={item.image} alt="" />
              <Holder>
                <h1>{item.title}</h1>
                <Hold>
                  <p>{item.year} .</p>
                  <p style={{ marginLeft: "10px" }}>
                    <FaStar
                      size={14}
                      color="yellow"
                      style={{ marginRight: "5px" }}
                    />
                    {item.rating} .
                  </p>
                  <p>{item.genre}</p>
                </Hold>
              </Holder>
            </Card>
          </Link>
        ))}
      </Wrapper>
    </Container>
  );
};

export default Toptrending;
const Hold = styled.div`
  display: flex;
  align-items: center;

  p {
    color: #fff;
  }
`;

const Holder = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: #00000075;
  padding-bottom: 20px;
  padding-left: 15px;
  flex-direction: column;
  display: flex;
  justify-content: flex-end;

  h1 {
    font-size: 23px;
    font-weight: 700;
    color: #fff;
    font-family: "Pacifico", cursive;
  }
`;
const Card = styled.div`
  width: 300px;
  height: 350px;
  border-radius: 10px;
  position: relative;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
const Wrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 35px;
`;

const Container = styled.div`
  width: 100%;
  margin-top: 50px;
  display: flex;
  flex-direction: column;
  /* background-color: #ff0000; */

  h2 {
    font-size: 20px;
    font-weight: 500;
    margin-bottom: 20px;
  }
`;
