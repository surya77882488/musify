import React, { useContext, useEffect, useState } from "react";
import { MyGarage } from "../../Context/AuthContex";
import { LuUserRoundX } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { _DB } from "../../backend/firebase";

const Myaccount = () => {
  // Get authuser from context
  const { authuser } = useContext(MyGarage);

  const uid = authuser?.uid;
  const [profile, setProfile] = useState(null);

  // Fetch Firestore user profile
  useEffect(() => {
    if (uid) {
      const user_profile_collection = doc(_DB, "user_profile", uid);
      const unsub = onSnapshot(user_profile_collection, (userInfo) => {
        if (userInfo.exists()) {
          setProfile(userInfo.data());
        } else {
          console.log("UserInfo not found");
        }
      });

      return () => unsub(); // clean up listener
    }
  }, [uid]);

  console.log("authuser", authuser);
  console.log("profile", profile);

  return (
    <section className="h-full w-full flex flex-col items-center text-white bg-slate-700">
      <header className="w-[60%] h-38 bg-slate-900 relative my-8 rounded-lg py-6">
        <div className="flex flex-col items-center">
          {authuser?.photoURL ? (
            <img
              src={authuser.photoURL}
              alt="Profile"
              className="w-[120px] h-[120px] border border-slate-300 rounded-full mb-3"
            />
          ) : (
            <div className="w-[120px] h-[120px] rounded-full bg-gray-500 flex items-center justify-center text-3xl">
              ?
            </div>
          )}
          <div className="text-white font-bold text-center leading-5">
            <h1>{authuser?.displayName || "No Name"}</h1>
            <h1>{authuser?.email || "No Email"}</h1>
          </div>
        </div>
      </header>

      <main className="w-[60%] bg-slate-950 rounded-lg">
        {profile ? (
          <section className="w-full p-5">
            <div className="flex gap-10">
              <div className="flex border w-[50%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">Full Name:</h1>
                </span>
                <span>
                  {profile.userfirstname} {profile.userlastname}
                </span>
              </div>

              <div className="flex border w-[50%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">Phone:</h1>
                </span>
                <span>{profile.userphone || "N/A"}</span>
              </div>
            </div>
          </section>
        ) : (
          <div className="flex items-center flex-col p-5">
            <h2 className="text-3xl">User Information Not Updated</h2>
            <div className="text-red-600 text-[200px] font-thin ">
              <LuUserRoundX />
            </div>

            <NavLink to="/profile/addprofile">
              <button className="px-4 py-2 mt-4 bg-green-400 rounded-md">
                Add Details
              </button>
            </NavLink>
          </div>
        )}
      </main>
    </section>
  );
};

export default Myaccount;
