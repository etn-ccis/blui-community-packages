import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

import arrowDropDown from "../../assets/icons/arrowDropDown.svg";
import arrowDropUp from "../../assets/icons/arrowDropUp.svg";
import search from "../../assets/icons/search.svg";

export const stencilStyle: SxProps<Theme> = () => ({
  width: "275px",
  height: "inherit",
  position: "relative",
  ".x6-widget-stencil": {
    backgroundColor: Colors.white[50],
    paddingTop: "10px",
  },
  ".x6-widget-stencil-title": {
    background: Colors.white[50],
    fontSize: "14px",
  },
  ".x6-widget-stencil-group[data-name=group1] .x6-graph": {
    width: "275px !important",
    height: "195px !important",
  },
  ".x6-widget-stencil-group[data-name=group2] .x6-graph": {
    width: "275px !important",
    height: "105px !important",
  },
  ".x6-widget-stencil-group[data-name=group3] .x6-graph": {
    width: "275px !important",
    height: "105px !important",
  },
  ".x6-widget-stencil-group[data-name=group4] .x6-graph": {
    width: "275px !important",
    height: "105px !important",
  },
  ".x6-widget-stencil-group[data-name=group5] .x6-graph": {
    width: "275px !important",
    height: "115px !important",
  },
  ".x6-widget-stencil-group[data-name=group6] .x6-graph": {
    width: "275px !important",
    height: "105px !important",
  },
  ".x6-widget-stencil-group[data-name=group7] .x6-graph": {
    width: "275px !important",
    height: "220px !important",
  },
  ".x6-widget-stencil-group > .x6-widget-stencil-group-title": {
    background: "#FFF",
  },
  ".x6-widget-stencil-group.collapsable > .x6-widget-stencil-group-title": {
    paddingLeft: "10px",
  },
  ".x6-widget-stencil-group.collapsable > .x6-widget-stencil-group-title::before":
    {
      backgroundImage: `url(${arrowDropDown})`,
      left: "90%",
      top: "4px",
      opacity: "unset",
    },
  ".x6-widget-stencil-group.collapsable.collapsed > .x6-widget-stencil-group-title::before":
    {
      backgroundImage: `url(${arrowDropUp})`,
      opacity: "unset",
    },
  ".x6-widget-stencil.collapsable > .x6-widget-stencil-title::before": {
    backgroundImage: `url(${arrowDropDown})`,
    left: "30%",
    top: "4px",
    opacity: "unset",
  },
  ".x6-widget-stencil.collapsable > .x6-widget-stencil-title": {
    paddingLeft: "10px",
  },
  ".x6-widget-stencil.collapsable.collapsed  > .x6-widget-stencil-title::before":
    {
      backgroundImage: `url(${arrowDropUp})`,
      opacity: "unset",
    },
  ".x6-widget-stencil.searchable > .x6-widget-stencil-content": {
    top: "90px",
  },
  ".x6-widget-stencil-search": {
    position: "absolute",
    top: "50px",
    width: "100%",
  },
  ".x6-widget-stencil-search-text": {
    width: "100%",
    height: "40px",
    maxHeight: "40px",
    margin: 0,
    border: "none",
    borderRadius: "0",
    borderBottom: `1px solid ${Colors.blue[50]}`,
    "::placeholder": {
      color: `${Colors.black[100]}`,
    },
    fontFamily: "Open Sans",
    fontSize: "16px",
    background: `url(${search}) no-repeat scroll 15px 5px`,
    padding: "0 10px 5px 45px",
  },
});

export const connectionsButtonStyle: SxProps<Theme> = () => ({
  border: "none",
  padding: "0 4px",
  color: Colors.black[500],
  fontWeight: 500,
  "&:hover": {
    backgroundColor: "transparent",
    border: "none",
  },
});

export const busbarTextStyle: SxProps<Theme> = () => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "grab",
});
