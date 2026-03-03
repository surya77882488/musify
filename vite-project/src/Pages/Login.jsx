import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { VscEye } from "react-icons/vsc";
import { VscEyeClosed } from "react-icons/vsc";
import { _Auth } from "../Backend/Firebase";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";

const Login = () => {

  let navigate = useNavigate()
  let [eye1, seteye1] = useState(false);
  function click1() {
    seteye1(!eye1);
  }
  let [data, setData] = useState({
    useremail: "",
    userpassword: "",
  });
  let { useremail, userpassword } = data;

  function handlechange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      let userData = await signInWithEmailAndPassword(
        _Auth,
        useremail,
        userpassword
      );

      if (userData.user.emailVerified === true) {
        toast.success("Successffully logged In");
        window.location.assign("/")
      }else{
        toast.error("Email is not verified!");
      }
      console.log(userData);
    } catch (err) {
      toast.error(err.code);
    }
  }

  return (
    <section className="w-full h-[calc(100vh-70px)] bg-slate-800 flex justify-center flex-col items-center">
      <header>
        <h1 className="mt-8 text-3xl text-purple-300 font-bold tracking-wider">
          Login
        </h1>
      </header>
      <main>
        <form
          className="w-[400px] bg-slate-900 border-b-2  mt-4 p-5 "
          onSubmit={handleSubmit}
        >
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
              onChange={handlechange}
              name="useremail"
              value={useremail}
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
              onChange={handlechange}
              name="userpassword"
              value={userpassword}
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


          
          <div className="text-white flex justify-between my-2">
             <h1>Forgot password?</h1>
             <NavLink to="/resetpassword" className="hover:text-blue-500 hover:underline">Reset password</NavLink>
          </div>


          <div className="mt-3">
            <button className="bg-purple-600 w-full py-2 roudned text-white text-sm font-bold ">
              Login
            </button>
          </div>
          <div className="text-white flex justify-center my-2 gap-2">
             <h1>New to MusiFY?</h1>
             <NavLink to="/register" className="text-blue-500 hover:underline">Register now</NavLink>
          </div>
        </form>
      </main>
    </section>
  );
};

export default Login;