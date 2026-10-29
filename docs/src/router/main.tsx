import React from "react";
import { Navigate, Route } from "react-router-dom";
import {
  pageDefinitions,
  RouteConfig,
} from "../__configuration__/navigationMenu";

const buildRoutes = (routes: RouteConfig[]): JSX.Element[] =>
  routes.map((route) => {
    const subPages = [...(route.pages || []), ...(route.children || [])];
    return (
      <Route key={route.path} path={route.path} element={route.element}>
        {buildRoutes(subPages)}
        {route.indexElement && <Route index element={route.indexElement} />}
        {subPages.length > 0 && (
          <>
            {!route.indexElement && (
              <Route
                path={""}
                element={<Navigate replace to={subPages[0].path || ""} />}
              />
            )}
            <Route
              path={"*"}
              element={<Navigate replace to={subPages[0].path || ""} />}
            />
          </>
        )}
      </Route>
    );
  });

export const MainRouter = (
  <>
    {buildRoutes(pageDefinitions)}
    <Route path={"*"} element={<Navigate replace to={"/"} />} />
  </>
);
