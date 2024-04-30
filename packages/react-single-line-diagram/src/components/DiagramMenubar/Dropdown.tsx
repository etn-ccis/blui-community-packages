import React from "react";
import MenuItems from "./MenuItems";

const Dropdown = ({ submenus, dropdown, depthLevel }: any): any => {
  // eslint-disable-next-line no-param-reassign
  depthLevel = depthLevel + 1;
  const dropdownClass = depthLevel > 1 ? "dropdown-submenu" : "";

  return (
    <ul
      className={`dropdown ${dropdownClass} ${dropdown ? "show" : ""}`}
      key={depthLevel}
    >
      {submenus.map((submenu: any, index: any): any => (
        <MenuItems
          items={submenu}
          menuLevel={index}
          key={index}
          depthLevel={depthLevel}
        />
      ))}
    </ul>
  );
};
export default Dropdown;
