import React from "react";
import { NavLink } from "react-router-dom";
import { MdAccountBox, MdAddAPhoto } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import { TbLockPassword } from "react-icons/tb";
import { IoSettingsOutline } from "react-icons/io5";

const ProfileSidebar = () => {
  return (
    <section className="basis-[16%] h-screen bg-slate-950 text-white p-2 font-bold text-[18px]  ">
      <nav>
        <ul className="flex flex-col gap-3">
          <li>
            <NavLink to="/profile/myaccount" className="hover:bg-slate-400 w-full p-3  block rounded flex gap-1 items-center ">
              <MdAccountBox className="text-slate-200" />
              <h1>My Account</h1>
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile/addprofile" className="hover:bg-slate-400 w-full p-3  block rounded flex gap-1 items-center ">
              <FaUserEdit />

              <h1>Add Profile</h1>
            </NavLink>
          </li>
          <li>
            <NavLink className="hover:bg-slate-400 w-full p-3  block rounded flex gap-1 items-center ">
              <TbLockPassword />
              <h1>Change Password</h1>
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile/uploadPhoto" className="hover:bg-slate-400 w-full p-3  block rounded flex gap-1 items-center ">
              <MdAddAPhoto />
              <h1>Upload Photo</h1>
            </NavLink>
          </li>
          <li>
            <NavLink className="hover:bg-slate-400 w-full p-3  block rounded flex gap-1 items-center ">
              <IoSettingsOutline />
              <h1>Settings</h1>
            </NavLink>
          </li>
        </ul>
      </nav>
    </section>
  );
};

export default ProfileSidebar;