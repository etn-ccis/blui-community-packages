import { ToggleButton, ToggleButtonGroup, Box } from "@mui/material";
import React from "react";
import PropTypes from "prop-types";

function TimeSelector({
  graphWidth,
  searchCurrent,
  setSearchCurrent,
  granularity,
  setGranularity,
}) {
  const handleGranularityChange = (event, newGranularity) => {
    if (newGranularity !== null) {
      setGranularity(newGranularity);
    }
  };

  const handleCurrentChange = (event, newCurrent) => {
    if (newCurrent !== null) {
      setSearchCurrent(newCurrent);
    }
  };

  const buttonStyles = {
    padding: "8.5px 12px",
    textTransform: "capitalize",
    fontFamily: "Open Sans",
    fontStyle: "normal",
    fontWeight: 400,
    fontSize: "14px",
    lineHeight: "19px",
    "&.Mui-selected": {
      backgroundColor: "#007BC1",
      color: "#FFFFFF",
    },
    "&.Mui-selected:hover": {
      backgroundColor: "#005f91",
      color: "#FFFFFF",
    },
  };

  return (
    <Box display="flex">
      <Box>
        <ToggleButtonGroup
          value={searchCurrent}
          exclusive
          onChange={handleCurrentChange}
          aria-label="current selection"
          sx={{
            border: "1px solid #007BC1",
            borderRadius: "4px",
            boxSizing: "border-box",
            height: "40px",
            overflow: "hidden",
          }}
        >
          <ToggleButton
            value={false}
            aria-label="full"
            sx={{
              ...buttonStyles,
              border: "1px solid #007BC1",
              borderWidth: "0 1px 0 0",
              borderRadius: "0",
              color: "#007BC1",
            }}
          >
            Full
          </ToggleButton>
          <ToggleButton
            value
            aria-label="partial"
            sx={{
              ...buttonStyles,
              border: "1px solid #007BC1",
              borderWidth: "0 0 0 1px",
              borderRadius: "0",
              color: "#007BC1",
            }}
          >
            Partial
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Box
        sx={{
          width: graphWidth - 315,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <ToggleButtonGroup
          value={granularity}
          exclusive
          onChange={handleGranularityChange}
          aria-label="granularity selection"
          sx={{
            border: "1px solid #007BC1",
            borderRadius: "4px",
            boxSizing: "border-box",
            height: "40px",
            overflow: "hidden",
          }}
        >
          <ToggleButton
            value="day"
            aria-label="day"
            sx={{
              ...buttonStyles,
              border: "1px solid #007BC1",
              borderWidth: "0 1px 0 0",
              borderRadius: "0",
              color: "#007BC1",
            }}
          >
            Day
          </ToggleButton>
          <ToggleButton
            value="week"
            aria-label="week"
            sx={{
              ...buttonStyles,
              border: "1px solid #007BC1",
              borderWidth: "0 1px 0 0",
              borderRadius: "0",
              color: "#007BC1",
            }}
          >
            Week
          </ToggleButton>
          <ToggleButton
            value="month"
            aria-label="month"
            sx={{
              ...buttonStyles,
              border: "1px solid #007BC1",
              borderWidth: "0 1px 0 0",
              borderRadius: "0",
              color: "#007BC1",
            }}
          >
            Month
          </ToggleButton>
          <ToggleButton
            value="year"
            aria-label="year"
            sx={{
              ...buttonStyles,
              border: "1px solid #007BC1",
              borderWidth: "0 0 0 1px",
              borderRadius: "0",
              color: "#007BC1",
            }}
          >
            Year
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
}

TimeSelector.propTypes = {
  graphWidth: PropTypes.number,
};

TimeSelector.defaultProps = {
  graphWidth: 900,
};

export default TimeSelector;
