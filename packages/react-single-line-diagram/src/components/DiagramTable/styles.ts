import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

export const dataGridStyle: SxProps<Theme> = () => ({
  borderWidth: 0,
  overflow: "unset",
  "& .MuiDataGrid-row": {
    cursor: "pointer",
  },
  "& .MuiDataGrid-columnHeaders": {
    position: "sticky",
  },
  "& .MuiDataGrid-virtualScroller": {
    marginTop: "0 !important",
    overflow: "hidden",
  },
  "& .MuiDataGrid-cell:focus": {
    outline: "none",
  },
  "& .MuiDataGrid-columnHeader:focus": {
    outline: "none",
  },
  "& .MuiDataGrid-columnHeader:focus-within": {
    outline: "none",
  },
  "& .MuiDataGrid-cell:focus-within": {
    outline: "none",
  },
  "& .MuiDataGrid-footerContainer": {
    borderTop: "none",
  },
});
