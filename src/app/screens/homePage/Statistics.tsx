import React from "react";
import { Box, Container, Stack } from "@mui/material";

const statistics = [
  {
    num: "05+",
    title: "Trusted Brands",
    text: "Explore leading laptop brands",
  },
  {
    num: "PRO",
    title: "Premium Performance",
    text: "Built for work, study and gaming",
  },
  {
    num: "100%",
    title: "Quality Focused",
    text: "Technology you can rely on",
  },
  {
    num: "CARE",
    title: "Customer First",
    text: "Here to help before and after purchase",
  },
];

export default function Statistics() {
  return (
    <div className="statis-frame">
      <Container>
        <Stack className="info">
          {statistics.map((item) => (
            <Box className="static-box" key={item.num}>
              <Box className="static-num">{item.num}</Box>

              <Box className="static-title">{item.title}</Box>

              <Box className="static-text">{item.text}</Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </div>
  );
}
