import { sendPasswordResetEmail } from "firebase/auth";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { _Auth } from "../Backend/Firebase";
import toast from "react-hot-toast";

const ResetPassword = () => {
  let [email, setEmail] = useState("");

  function handlechange(e) {
    setEmail(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try{
        await sendPasswordResetEmail(_Auth,email)
        toast.success(`Reset mail sent to ${email}  successfully`)
    }

    catch(err){
        console.log(err)
       toast.error(err.code)
    }
  }


  return (
    <section className="w-full h-[calc(100vh-70px)] bg-slate-800 flex justify-center flex-col items-center">
      <header>
        <h1 className="mt-8 text-3xl text-purple-300 font-bold tracking-wider">
          ResetPassword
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
              value={email}
            />
          </div>

          <div className="mt-3">
            <button className="bg-purple-600 w-full py-2 roudned text-white text-sm font-bold ">
              ResetPassword
            </button>
          </div>
          <div className="text-white flex justify-center underline my-2">
            <NavLink
              to="/login"
              className="hover:text-blue-500 hover:underline"
            >
              Back to login
            </NavLink>
          </div>
        </form>
      </main>
    </section>
  );
};

export default ResetPassword;