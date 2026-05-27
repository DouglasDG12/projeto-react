import styled from "styled-components";

export const Button = styled.button`
    border: none;
    border-radius: 30px;
    background: linear-gradient(180deg, #fe7e5d 0%, #ff6378 100%);
    font-size: 16px;
    color: #fff;
    padding: 16px 32px;
    width: fit-content;
    cursor: pointer;

    &:hover{
        opacity: 0.8;
    }

    &:active{
        opacity: 0.5;
    }

`
