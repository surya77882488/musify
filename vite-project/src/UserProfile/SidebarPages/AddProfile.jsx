import React, { useContext, useState } from "react";
import { MyGarage } from "../../Context/AuthContex";
import { doc, setDoc } from "firebase/firestore";
import { _DB } from "../../Backend/Firebase";

const AddProfile = () => {
  let { authuser } = useContext(MyGarage);

  let { uid } = authuser || "";

  let [data, setData] = useState({
    userfirstname: "",
    userlastname: "",
    userdob: "",
    userage: "",
    usergender: "",
    useraddress: "",
    userlang: "",
    userstate: "",
    usercity: "",
    role:"user",
  });

  const {
    userfirstname,
    userlastname,
    userdob,
    userage,
    usergender,
    useraddress,
    userlang,
    userstate,
    usercity,
    role,
  } = data;

 

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handlesubmit(e) {
    e.preventDefault();
    // console.log(data);

    try{
      let {email , photoURL, displayName} = authuser;
      let obj = {
        userfirstname,
        userlastname,
        userdob,
        userage,
        usergender,
        useraddress,
        userlang,
        userstate,
        usercity,
        role
      };
  
      let user_profile_collection = doc(_DB, "user_profile", uid);
  
      await setDoc(user_profile_collection, {
        ...obj,
        email,
        photoURL,
        displayName,
        uid,
        role,
      });
    }
    catch(error){
      console.log(error)
    }
  }

 

  return (
    <section className="w-full bg-slate-900  flex  items-center pt-5 flex-col ">
      <header>
        <h1 className="text-3xl text-purple-600 font-bold mb-4">
          Update Profile
        </h1>
      </header>
      <main>
        <form
          action=""
          className="bg-slate-800 p-5 w-[70vw]  rounded"
          onSubmit={handlesubmit}
        >
          <div className="flex gap-3 mb-3 bg-slate-900 p-3 rounded-md">
            {/* //!first row */}
            <div className="py-2 w-1/3 flex flex-col">
              <label
                htmlFor="firstname"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                FirstName:
              </label>
              <input
                type="text"
                name="userfirstname"
                value={userfirstname}
                id="firstname"
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white  "
                onChange={handleChange}
              />
            </div>
            <div className="py-2 flex  w-1/3 flex-col">
              <label
                htmlFor="lastname"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                LastName:
              </label>
              <input
                type="text"
                name="userlastname"
                value={userlastname}
                onChange={handleChange}
                id="lastname"
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white  "
              />
            </div>
            <div className="py-2 flex  w-1/3 flex-col">
              <label
                htmlFor="dob"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                DOB:
              </label>
              <input
                type="date"
                value={userdob}
                onChange={handleChange}
                name="userdob"
                id="dob"
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white  "
              />
            </div>
          </div>
          <div className="flex gap-10 mb-3 bg-slate-900 p-3 rounded-md">
            {/* //!Second row */}
            <div className="py-2 w-1/3 flex flex-col">
              <label
                htmlFor="age"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                Age:
              </label>
              <input
                type="text"
                name="userage"
                value={userage}
                onChange={handleChange}
                id="age"
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white  "
              />
            </div>
            <div className="py-2 flex  w-1/2 flex-col">
              <label
                htmlFor="gender"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 mb-3 "
              >
                Gender:
              </label>

              <div className="flex items-center gap-10">
                <label className="text-white">
                  <input
                    type="radio"
                    name="usergender"
                    value="Male"
                    onChange={handleChange}
                    className="mr-2"
                    checked={usergender === "Male"}
                  />
                  Male
                </label>
                <label className="text-white">
                  <input
                    type="radio"
                    name="usergender"
                    value="Female"
                    onChange={handleChange}
                    className="mr-2"
                    checked={usergender === "Female"}
                  />
                  Female
                </label>
                <label className="text-white">
                  <input
                    type="radio"
                    name="usergender"
                    value="Others"
                    onChange={handleChange}
                    className="mr-2"
                    checked={usergender === "Others"}
                  />
                  Others
                </label>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mb-3 bg-slate-900 p-3 rounded-md">
            {/* //!Third row */}
            <div className="py-2 w-full flex flex-col">
              <label
                htmlFor="address"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                Address:
              </label>

              <textarea
                name="useraddress"
                id="address"
                value={useraddress}
                onChange={handleChange}
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white "
              ></textarea>
            </div>
          </div>
          <div className="flex gap-3 mb-3 bg-slate-900 p-3 rounded-md">
            {/* //!fourth row */}
            <div className="py-2 w-1/3 flex flex-col">
              <label
                htmlFor="lang"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                Language:
              </label>
              <input
                type="text"
                name="userlang"
                value={userlang}
                id="lang"
                onChange={handleChange}
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white  "
              />
            </div>
            <div className="py-2 flex  w-1/3 flex-col">
              <label
                htmlFor="state"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                State:
              </label>
              <input
                type="text"
                name="userstate"
                value={userstate}
                onChange={handleChange}
                id="state"
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white  "
              />
            </div>
            <div className="py-2 flex  w-1/3 flex-col">
              <label
                htmlFor="city"
                className="text-sm font-medium leading-5 tracking-wider text-gray-100 "
              >
                City:
              </label>
              <input
                type="text"
                name="usercity"
                value={usercity}
                onChange={handleChange}
                id="city"
                className=" p-2 rounded-sm text-white border-gray-500 border outline-none  placeholder:text-white  "
              />
            </div>
          </div>

          <div className="pt-4 text-center">
            <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-green-600">
              AddProfile
            </button>
          </div>
        </form>
      </main>
    </section>
  );
};

export default AddProfile;