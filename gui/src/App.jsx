import React from "react";
import TaskBoard from "./components/TaskBoard";
import { Container } from "@mui/material";

export default function App(){
  return (
    <Container maxWidth="lg" style={{marginTop:20}}>
      <h1>University Task Organizer</h1>
      <TaskBoard />
    </Container>
  )
}
