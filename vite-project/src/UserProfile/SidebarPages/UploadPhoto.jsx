import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import { MyGarage } from "../../Context/AuthContex";
import { updateProfile } from "firebase/auth";

const UploadPhoto = () => {
  let { authuser } = useContext(MyGarage);

  let [photofile, setPhotoFile] = useState();

  let [photopreview, setPhotoPreview] = useState();

  function handlechangefile(e) {
    let file = e.target.files[0];
    setPhotoFile(file);

    let data = URL.createObjectURL(file);
    setPhotoPreview(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    let data = new FormData();
    data.append("file", photofile);
    data.append("upload_preset", "music_musify");
    data.append("cloud_name", "dkv2cpvin");

    let response = await fetch(
      "https://api.cloudinary.com/v1_1/dkv2cpvin/image/upload",
      {
        method: "POST",
        body: data,
      }
    );

    let result = await response.json();
    let imageUrl = result.url;

    await updateProfile(authuser,{
      photoURL:imageUrl
    });

    toast.success("uploaded successfully")
    window.location.assign("/profile/myaccount");
  }

  return (
    <section className="w-full h-screen bg-slate-800 flex justify-center flex-col items-center">
      <header>
        <h1 className="mt-8 text-3xl text-purple-300 font-bold tracking-wider mb-4">
          UploadPhoto
        </h1>
      </header>
      <main>
        <form
          className="w-[400px] bg-slate-900 border-b-2 p-5 "
          onSubmit={handleSubmit}
        >
          <div className="py-2">
            <label
              htmlFor="file"
              className="text-white tracking-widest font-bold mb-2"
            >
              Upload Photo Here!
            </label>

            {photopreview && (
              <img
                src={photopreview}
                alt=""
                className="rounded-full m-auto w-[180px] h-[180px] p-2 "
              />
            )}

            <input
              type="file"
              id="file"
              className="w-full border rounded  border-slate-300 placeholder:text-white focus:outline-0 px-3 py-2 text-white file:px-3 file:py-1 file:bg-slate-500 file:rounded-md  "
              onChange={handlechangefile}
              name="uploadPhoto"
            />
          </div>

          <div className="mt-3">
            <button className="bg-purple-600 w-full py-2 roudned text-white text-sm font-bold ">
              Upload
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

export default UploadPhoto;