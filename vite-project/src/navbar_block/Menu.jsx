import React, { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { MyGarage } from "../Context/AuthContex";
import { doc, onSnapshot } from "firebase/firestore";
import { _DB } from "../backend/firebase";

const Menu = () => {

 let {authuser,logout} =  useContext(MyGarage)
 let uid = authuser?.uid;

  let [profile, setProfile] = useState();
 
   useEffect(() => {
    if(uid){
     function fetchdata() {
         let user_profile_collection = doc(_DB, "user_profile", uid);
         onSnapshot(user_profile_collection, (userInfo) => {
           if (userInfo.exists()) {
             setProfile(userInfo?.data());
           } else {
             console.log("UserInfo not found");
           }
         });
       } 
       fetchdata();
     }
     
   }, [uid]);
   console.log(profile?.role);


  function AuthenticatedUser() {
    return (
      <>

        {
          profile?.role == "admin" && <>
            <li>
          <NavLink to="/admin" className="px-4 py-2 rounded-md hover:bg-blue-600 flex gap-2 items-center h-10 ">
           
             <h1>Admin</h1>
           
          </NavLink>
        </li>
          </>
        }

        <li>
          <NavLink to="/profile" className="px-4 py-2 rounded-md hover:bg-blue-600 flex gap-2 items-center h-10 ">
           
              <h1>{authuser.displayName}</h1>
              <img
                src={authuser.photoURL}
                alt=""
                className="w-[35px] h-[35px] mx-1 rounded-full"
              />
           
          </NavLink>
        </li>

        <li>
          <button onClick={logout} className="px-4 py-2 rounded-md hover:bg-blue-600">
            logout
          </button>
        </li>
      </>
    );
  }

  function AnonymouseUser() {
    return (
      <>
        <li>
          <NavLink
            to="/login"
            className="px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Login
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/register"
            className="px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Register
          </NavLink>
        </li>
      </>
    );
  }

  return (
    <>
      <ul className="flex gap-5 text-[16px] font-bold items-center">
        <li>
          <NavLink to="/Album" className="px-4 py-2 rounded-md hover:bg-blue-600">
            Home
          </NavLink>
        </li>

        {authuser ?<AuthenticatedUser/>:<AnonymouseUser/>}


      </ul>
    </>
  );
};

export default Menu;