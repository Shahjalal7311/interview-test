"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  Typography,
  Divider,
  IconButton,
  Button,
  Stack,
  Checkbox,
} from "@mui/material";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

const pages: string[] = ["Page 1", "Page 2", "Page 3", "Page 4"];

export default function Home(){
  const [allChecked, setAllChecked] = useState(false);
  const [checkedPages, setCheckedPages] = useState<boolean[]>(new Array(pages.length).fill(false));

  const handleAllPagesToggle = () => {
    const newValue = !allChecked;
    setAllChecked(newValue);
    setCheckedPages(new Array(pages.length).fill(newValue));
  };

  const handlePageToggle = (index: number) => {
    const newCheckedPages = [...checkedPages];
    newCheckedPages[index] = !newCheckedPages[index];
    setCheckedPages(newCheckedPages);
    setAllChecked(newCheckedPages.every(checked => checked));
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f4f4",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card
        sx={{
          width: 370,
          borderRadius: 3,
          pt: "10px",
          pb: "10px",
          boxShadow: "0px 12px 30px rgba(0,0,0,0.15)",
        }}
      >
        {/* All pages */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          onClick={handleAllPagesToggle}
          sx={{
            width: 370,
            height: 42,
            pt: "8px",
            pr: "22px",
            pb: "8px",
            pl: "22px",
            opacity: 1,
            cursor: "pointer",
            transition: "background-color 0.2s",
            "&:hover": {
              backgroundColor: "transparent",
              opacity: allChecked ? 1 : .7,
              "& .checkbox-box": {
                opacity: 1,
                backgroundColor: allChecked ? "white" : "transparent",
                border: allChecked ? "1.5px solid #CDCDCD" : "1.5px solid #CDCDCD",
                "& .check-icon": {
                  display: "block",
                  color: allChecked ? "#CDCDCD" : "#CDCDCD",
                },
              },
            },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Montserrat",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "14px",
              lineHeight: "130%",
              letterSpacing: "0px",
              verticalAlign: "middle",
              opacity: 1,
            }}
          >
            All pages
          </Typography>
          <Box
            className="checkbox-box"
            sx={{
              width: 23,
              height: 23,
              border: allChecked ? "1.5px solid #1976d2" : "1.5px solid #CDCDCD",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: allChecked ? "#1976d2" : "transparent",
              transition: "background-color 0.2s",
            }}
          >
            <CheckRoundedIcon
              className="check-icon"
              sx={{
                fontSize: 18,
                color: "white",
                display: allChecked ? "block" : "none",
              }}
            />
          </Box>
        </Stack>

        <Divider sx={{
          width: '340px',
          margin: '0 auto',
          color: '#CDCDCD',
        }} />

        {/* Pages */}
        {pages.map((page: string, index: number) => (
          <Stack
            key={page}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            onClick={() => handlePageToggle(index)}
            sx={{
              width: 370,
              height: 42,
              pt: "8px",
              pr: "22px",
              pb: "8px",
              pl: "22px",
              opacity: 1,
              cursor: "pointer",
              transition: "background-color 0.2s",
              "&:hover": {
                backgroundColor: "transparent",
                opacity: checkedPages[index] ? 1 : .7,
                "& .checkbox-box": {
                  opacity: 1,
                  backgroundColor: checkedPages[index] ? "white" : "transparent",
                  border: checkedPages[index] ? "1.5px solid #CDCDCD" : "1.5px solid #CDCDCD",
                  "& .check-icon": {
                    display: "block",
                    color: "#CDCDCD",
                  },
                },
              },
            }}
          >
            <Typography
              sx={{
                fontFamily: "Montserrat",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "14px",
                lineHeight: "130%",
                letterSpacing: "0px",
                verticalAlign: "middle",
                opacity: 1,
              }}
            >
              {page}
            </Typography>
            <Box
              className="checkbox-box"
              sx={{
                width: 23,
                height: 23,
                border: checkedPages[index] ? "1.5px solid #1976d2" : "1.5px solid #CDCDCD",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: checkedPages[index] ? "#1976d2" : "transparent",
                transition: "background-color 0.2s",
              }}
            >
              <CheckRoundedIcon
                className="check-icon"
                sx={{
                  fontSize: 18,
                  color: "white",
                  display: checkedPages[index] ? "block" : "none",
                }}
              />
            </Box>
          </Stack>
        ))}

        <Divider sx={{
          width: '340px',
          margin: '0 auto',
          mb: '10px',
          color: '#CDCDCD',
        }} />

        {/* Done Button */}
       <Box
        sx={{
          pt: "10px",
          pb: '10px',
        }}
       >
         <Button
          fullWidth
          variant="contained"
          sx={{
            width: 340,
            height: 40,
            display: "flex",
            margin: "0 auto",
            borderRadius: "4px",
            pt: "10px",
            pr: "20px",
            pb: "10px",
            pl: "20px",
            gap: "10px",
            opacity: 1,
            backgroundColor: "#FFD84D",
            color: "#000",
            fontWeight: 600,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#FFCE22",
              boxShadow: "none",
            },
          }}
        >
          <Typography sx={{
            fontFamily: "Montserrat",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "14px",
            lineHeight: "130%",
            letterSpacing: "0px",
            verticalAlign: "middle",
          }}>Done</Typography>
        </Button>
       </Box>
      </Card>
    </Box>
  );
}
