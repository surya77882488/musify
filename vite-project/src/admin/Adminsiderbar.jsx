import React from "react";
import { NavLink } from "react-router-dom";
import { MdAccountBox } from "react-icons/md";

const AlbumSidebar = () => {
  return (
    <section className="basis-[16%] bg-slate-900 min-h-screen text-white p-2 font-bold text-[18px]">
      <nav>
        <ul className="flex flex-col gap-3">
          <li>
            <NavLink
              to="/Album"
              className={({ isActive }) =>
                `hover:bg-slate-400 w-full p-3 block rounded flex gap-1 items-center ${
                  isActive ? "bg-slate-700" : ""
                }`
              }
            >
              <MdAccountBox className="text-slate-200 text-xl" />
              <h1>Create Album</h1>
            </NavLink>
          </li>
        </ul>
      </nav>
    </section>
  );
};

export default AlbumSidebar;
