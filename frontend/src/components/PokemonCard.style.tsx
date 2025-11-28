import styled from "styled-components";

const PokemonCardWrapper = styled.li`
  display: flex;
  gap: 5px;
  align-items: center;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 12px 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  background-color: #fafafa;
  width: 180px;
  min-height: 110px;
  margin: 0 auto;

  img {
    width: 72px;
    height: 72px;
    object-fit: contain;
  }

  h3 {
    margin: 0;
    text-transform: capitalize;
    font-size: 20px;
  }

  p {
    margin: 2px 0;
  }
`;

export default PokemonCardWrapper;

