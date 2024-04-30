import React, { useState } from "react";

import { useTranslation } from "react-i18next";

import { FormControl, InputAdornment, TextField } from "@mui/material";
import { Search, Close } from "@mui/icons-material";

import { useApp } from "../../context/appContextProvider";

export const SearchBar: React.FC = () => {
  const { t } = useTranslation();
  const { searchKeyword, setSearchKeyword } = useApp();
  const [showClearIcon, setShowClearIcon] = useState<string>("none");

  /**
   * Change search keyword
   * @param e React.ChangeEvent<HTMLInputElement>
   */
  const handleChangeSearch = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const keyword = e.target.value;
    setSearchKeyword(keyword);
    setShowClearIcon(keyword === "" ? "none" : "flex");
  };

  /**
   * Clear input text
   */
  const handleClickClear = (): void => {
    setSearchKeyword("");
    setShowClearIcon("none");
  };

  return (
    <FormControl
      id="searchBar-formControl"
      sx={{ width: "100%", padding: "16px" }}
    >
      <TextField
        id="searchBar-inputField"
        name="search"
        size="small"
        variant="outlined"
        type="text"
        fullWidth
        value={searchKeyword}
        onInput={handleChangeSearch}
        placeholder={t("searchPlaceholder")}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment
              position="end"
              style={{ display: showClearIcon, cursor: "pointer" }}
              onClick={handleClickClear}
            >
              <Close />
            </InputAdornment>
          ),
        }}
      />
    </FormControl>
  );
};
