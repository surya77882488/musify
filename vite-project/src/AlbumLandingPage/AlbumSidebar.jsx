import React from "react";
import { NavLink } from "react-router-dom";
import { MdAccountBox, MdAddAPhoto } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import { TbLockPassword } from "react-icons/tb";
import { IoSettingsOutline } from "react-icons/io5";

const AlbumSidebar = () => {
  return (
    <section className="basis-[16%] bg-slate-900 text-white p-2 font-bold text-[18px]  ">
      <nav>
        <ul className="flex flex-col gap-3">
          <li>
            <NavLink to="/Album" className="hover:bg-slate-400 w-full p-3  block rounded flex gap-1 items-center ">
              <MdAccountBox className="text-slate-200" />
              <h1>My Account</h1>
            </NavLink>
          </li>
        </ul>
      </nav>
    </section>
  );
};

export default AlbumSidebar;