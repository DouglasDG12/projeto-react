import styled from "styled-components";

export const Container = styled.div`
    background-color: #181f36;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    padding: 20px;
    height: 100vh;

`

export const TopBackground = styled.div`
    background: linear-gradient(to right, #fe7e5d, #7f3841);
    height: 30vh;
    width: 90vw;
    max-width: 800px;
    border-radius: 30px;

    display: flex;
    align-items: center;
    justify-content: center;

    img{
        max-height: 100%;
        max-width: 100%;
    }


`

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    max-width: 500px;
`

export const Title = styled.h2`
    color: #fff;
    text-align: center;
    font-size: 38px;
    font-weight: 600;
    font-style: normal;
`

export const ContainerInput = styled.div`
    display: flex;
    gap: 20px;
`

export const Input = styled.input`
    border-radius: 20px;
    border: 1px solid #d2dae2;
    background-color: #fff;
    padding: 20px;
    outline: none;
    width: 100%;
    
    
`

export const InputLabel = styled.label`
    color: #fff;
    font-size: 12px;
    font-weight: 500px;

    span{
        color: #ef4f45;
        font-weight: bold;
    }
`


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

