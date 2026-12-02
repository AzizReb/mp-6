"use client";
import styled from "styled-components";

export const Card = styled.main`
    width: 90vw;
    max-width: 40vw;
    margin: 8% auto;
    padding: 3%;
    background-color: #ffffff;
    border: 1px #d0d7de solid;
    text-align: center;
`;

export const Button = styled.button`
    padding: 2% 6%;
    margin: 4% 0% 0%;
    font: calc(2px + 1vw) ui-monospace, Menlo, monospace;
    background-color: #24292f;
    color: #ffffff;
    border: 1px #24292f solid;
`;

export const Avatar = styled.img`
    width: 40%;
    border: 3px #d0d7de solid;
`;