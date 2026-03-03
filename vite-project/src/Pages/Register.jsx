import React, { useState } from "react";
import { VscEye } from "react-icons/vsc";
import { VscEyeClosed } from "react-icons/vsc";
import { _Auth } from "../Backend/Firebase";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";

const Register = () => {

  let navigate = useNavigate()

  
  let [data, setData] = useState({
    username: "",
    useremail: "",
    userpassword: "",
    userconfirmpassword: "",
  });

  let { username, useremail, userpassword, userconfirmpassword } = data;

  let [eye1, seteye1] = useState(false);
  let [eye2, seteye2] = useState(false);

  function click1() {
    seteye1(!eye1);
  }
  function click2() {
    seteye2(!eye2);
  }

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (userpassword === userconfirmpassword) {
        //!step1 : We are creating the user in the firebase by the help of createuserwithemailandpassword()
        let userData = await createUserWithEmailAndPassword(
          _Auth,
          useremail,
          userpassword
        );

       
        //!step 2 -> Sending email verification
        sendEmailVerification(userData.user);
        console.log(userData.user);
        toast.success("verification email has been sent to " + useremail);



        //!updating

        updateProfile(userData.user,{
          displayName:username,
          photoURL :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ41A81cAVOwJ6e58SZMxg_Fh-VSwnYIWb3Bw&s"
        })

        console.log(userData.user);


        navigate("/login")
      }
      else{
        toast.error("Incorrect Password")
      }
    } catch (err) {
      // console.log(err);
      toast.error("Error" + err.code);
    }
  }

  return (
    <section className="w-full h-[calc(100vh-70px)] bg-slate-800 flex justify-center flex-col items-center">
      <header>
        <h1 className="mt-8 text-3xl text-purple-300 font-bold tracking-wider">
          Register
        </h1>
      </header>
      <main>
        <form
          className="w-[400px] bg-slate-900 border-b-2  mt-4 p-5"
          onSubmit={handleSubmit}
        >
          <div className="py-2">
            <label
              htmlFor="name"
              className="text-white tracking-widest font-bold"
            >
              Username
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter you name"
              className="w-full border rounded  border-slate-300 placeholder:text-white focus:outline-0 px-3 py-2 text-white"
              onChange={handleChange}
              value={username}
              name="username"
            />
          </div>
          <div className="py-2">
            <label
              htmlFor="email"
              className="text-white tracking-widest font-bold"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter you email"
              className="w-full border rounded  border-slate-300 placeholder:text-white focus:outline-0 px-3 py-2 text-white"
              onChange={handleChange}
              value={useremail}
              name="useremail"
            />
          </div>
          <div className="py-2 relative">
            <label
              htmlFor="password"
              className="text-white tracking-widest font-bold"
            >
              Password
            </label>
            <input
              type={eye1 ? "password" : "text"}
              id="password"
              placeholder="Enter you password"
              className="w-full border rounded  border-slate-300 placeholder:text-white focus:outline-0 px-3 py-2 text-white"
              onChange={handleChange}
              value={userpassword}
              name="userpassword"
            />
            <span
              onClick={click1}
              className="absolute right-2 top-12 text-white"
            >
              {eye1 ? (
                <VscEyeClosed className="text-white" />
              ) : (
                <VscEye className="text-white" />
              )}
            </span>
          </div>
          <div className="py-2 relative">
            <label
              htmlFor="cpassword"
              className="text-white tracking-widest font-bold"
            >
              Confirm Password
            </label>
            <input
              type={eye2 ? "password" : "text"}
              id="cpassword"
              placeholder="confirm password"
              className="w-full border rounded  border-slate-300 placeholder:text-white focus:outline-0 px-3 py-2 text-white"
              onChange={handleChange}
              value={userconfirmpassword}
              name="userconfirmpassword"
            />
            <span onClick={click2} className="absolute right-2 top-12">
              {eye2 ? (
                <VscEyeClosed className="text-white" />
              ) : (
                <VscEye className="text-white" />
              )}
            </span>
          </div>

          <div className="text-white flex justify-between my-2">
             <h1>Already have an account?</h1>
             <NavLink to="/login" className="hover:text-blue-500  underline">Login</NavLink>
          </div>

          <div className="my-1">
            <button className="bg-purple-600 w-full py-2 roudned text-white text-sm font-bold ">
              Register
            </button>
          </div>
        </form>
      </main>
    </section>
  );
};

export default Register;