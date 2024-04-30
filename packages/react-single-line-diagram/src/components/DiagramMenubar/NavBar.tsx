import React from "react";
import { menuItemsData } from "./MenuItemsData";
import MenuItems from "./MenuItems";

const Navbar = (): any => (
  <nav className="topbar-menu">
    <ul className="menus">
      {menuItemsData.map((menu, index) => {
        const depthLevel = 0;
        return (
          <MenuItems
            items={menu}
            menuLevel={index}
            key={index}
            depthLevel={depthLevel}
          />
        );
      })}
    </ul>
  </nav>
);

export default Navbar;
