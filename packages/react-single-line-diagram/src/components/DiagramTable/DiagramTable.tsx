import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { v4 as uuidv4 } from "uuid";

import { useTranslation } from "react-i18next";

import { formatRelative } from "date-fns";

import { useDispatch } from "react-redux";
import { addDiagram } from "../../redux";

import { Box, Tooltip, Typography } from "@mui/material";
import {
  DataGrid,
  GridColDef,
  GridRowParams,
  GridActionsCellItem,
  GridRenderCellParams,
} from "@mui/x-data-grid";

import { ListItemTag } from "@brightlayer-ui/react-components/";

import {
  ContentCopy,
  Create,
  MoreVert,
  Map,
  Architecture,
} from "@mui/icons-material";

import * as Colors from "@brightlayer-ui/colors";

import { dataGridStyle } from "./styles";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { DiagramDialog } from "../DiagramDialog/DiagramDialog";
import { OptionsMenu } from "../OptionsMenu/OptionsMenu";

import { DiagramType, DiagramTableType } from "../../types/types";

export const DiagramTable: React.FC<DiagramTableType> = ({ diagramList }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { setDiagramDialogOpen, setEditModeDialog } = useApp();
  const { selectedDiagram, setSelectedDiagram } = useGraph();
  const [gridRowParams, setGridRowParams] = useState<DiagramType>();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleTableActions = (
    e: React.MouseEvent<HTMLElement>,
    params: GridRowParams,
  ): void => {
    const id = e.currentTarget.id;
    setGridRowParams(params.row);
    const diagramName = params.row.name;

    if (id === "duplicate") {
      const newDiagramName: string = diagramName.replace(
        /_\d+/,
        (value: string): string => {
          const newName = value.replace(/\d+/, (number): string => {
            const copyNumber = parseInt(number) + 1;
            return copyNumber.toString();
          });
          return newName;
        },
      );

      dispatch(
        addDiagram({
          ...params.row,
          id: uuidv4(),
          name:
            diagramName.search(/_\d+/) === -1
              ? `${diagramName} copy_1`
              : newDiagramName,
          lastEdit: new Date().toString(),
        }),
      );
    }

    if (id === "edit") {
      setSelectedDiagram(params.row);
      setEditModeDialog(true);
      setDiagramDialogOpen(true);
    }

    if (id === "options") setAnchorEl(e.currentTarget);
  };

  const handleCloseOptionsMenu = (): void => setAnchorEl(null);

  const handleRowClick = (params: GridRowParams): void => {
    navigate(`/diagram/${params.row.id}`);
  };

  const RenderName = (params: GridRenderCellParams): JSX.Element => (
    <Typography variant="subtitle2">{params.value}</Typography>
  );

  const RenderType = (params: GridRenderCellParams): JSX.Element => {
    const value = params.value;

    return (
      <>
        {value === "microgrid" ? (
          <ListItemTag
            label={t("diagram.microgrid").toLocaleUpperCase()}
            fontColor={Colors.green[700]}
            backgroundColor={Colors.green[50]}
          />
        ) : (
          <ListItemTag
            label={t("diagram.nonSpecific").toLocaleUpperCase()}
            fontColor={Colors.lightBlue[500]}
            backgroundColor={Colors.lightBlue[50]}
          />
        )}
      </>
    );
  };

  const RenderSupportedViews = (params: GridRenderCellParams): JSX.Element => {
    const value = params.value;

    return (
      <>
        {value.map((supportedView: string) =>
          supportedView === "simple" && !value[1] ? (
            <Box key={supportedView} display="flex" gap="10px">
              <Architecture sx={{ color: Colors.gray[500] }} />
              <Typography>{t("diagram.simple")}</Typography>
            </Box>
          ) : supportedView === "map" ? (
            <Box key={supportedView} display="flex" gap="10px">
              <Map sx={{ color: Colors.gray[500] }} />
              <Typography>
                {t("diagram.simple")} + {t("diagram.map")}
              </Typography>
            </Box>
          ) : (
            <Box key={supportedView}></Box>
          ),
        )}
      </>
    );
  };

  const DiagramTableColumns: GridColDef[] = [
    {
      field: "name",
      headerName: t("diagram.fileName"),
      headerAlign: "left",
      width: 130,
      renderCell: RenderName,
    },
    {
      field: "lastEdit",
      headerName: t("diagram.lastModified"),
      headerAlign: "left",
      width: 130,
    },
    {
      field: "description",
      headerName: t("diagram.description"),
      headerAlign: "left",
      flex: 1,
      width: 130,
    },
    {
      field: "type",
      headerName: t("diagram.type"),
      headerAlign: "left",
      width: 130,
      renderCell: RenderType,
    },
    {
      field: "supportedViews",
      headerName: t("diagram.supportedViews"),
      headerAlign: "left",
      flex: 0.5,
      width: 130,
      renderCell: RenderSupportedViews,
    },
    {
      field: "actions",
      type: "actions",
      headerName: t("diagram.actions"),
      headerAlign: "left",
      width: 130,
      cellClassName: "actions",
      getActions: (params) => [
        <GridActionsCellItem
          key={1}
          id="duplicate"
          icon={
            <Tooltip title={t("button.duplicate")} arrow placement="top">
              <ContentCopy sx={{ "&:hover": { color: Colors.blue[500] } }} />
            </Tooltip>
          }
          label={t("button.duplicate")}
          onClick={(e: React.MouseEvent<HTMLElement>): void =>
            handleTableActions(e, params)
          }
        />,
        <GridActionsCellItem
          key={2}
          id="edit"
          icon={
            <Tooltip title={t("button.edit")} arrow placement="top">
              <Create sx={{ "&:hover": { color: Colors.blue[500] } }} />
            </Tooltip>
          }
          label={t("button.edit")}
          onClick={(e: React.MouseEvent<HTMLElement>): void =>
            handleTableActions(e, params)
          }
        />,
        <GridActionsCellItem
          key={3}
          id="options"
          icon={
            <Tooltip title={t("button.options")} arrow placement="top">
              <MoreVert sx={{ "&:hover": { color: Colors.blue[500] } }} />
            </Tooltip>
          }
          label={t("button.options")}
          onClick={(e: React.MouseEvent<HTMLElement>): void =>
            handleTableActions(e, params)
          }
        />,
      ],
    },
  ];

  const DiagramTableRows = diagramList.map((diagram: DiagramType) => ({
    id: diagram.id,
    name: diagram.name,
    lastEdit: formatRelative(Date.parse(diagram.lastEdit), new Date()),
    description: diagram.description,
    type: diagram.type,
    supportedViews: diagram.supportedViews,
  }));

  return (
    <>
      <DataGrid
        sx={dataGridStyle}
        rows={DiagramTableRows}
        columns={DiagramTableColumns}
        disableRowSelectionOnClick
        disableColumnMenu
        onRowClick={handleRowClick}
        initialState={{
          pagination: { paginationModel: { pageSize: 10 } },
        }}
        pageSizeOptions={[5, 10, 25]}
        hideFooterPagination={DiagramTableRows.length <= 10 ? true : false}
      />
      {selectedDiagram && <DiagramDialog />}
      {gridRowParams && (
        <OptionsMenu
          diagram={gridRowParams}
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          close={handleCloseOptionsMenu}
          isGridView={false}
        />
      )}
    </>
  );
};
