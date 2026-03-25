import { useState } from "react";
import ClickAwayListener from "../ClickAwayListener";

export default function NavSearch() {
  const [open, setOpen] = useState(false);
  return (
    <div className="nav-search">
      <ClickAwayListener onClickAway={() => setOpen(false)}>
        <div className="wrapper">
          <button className="search-icon" onClick={() => setOpen(true)}>
            <i className="fa fa-search" />
          </button>
          {open && (
            <div className="inp-wrapper">
              <input placeholder="Search" />
            </div>
          )}
        </div>
      </ClickAwayListener>
    </div>
  );
}
