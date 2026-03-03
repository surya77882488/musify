import { createBrowserRouter } from "react-router-dom";
import Layout from "../Navbar_Block/Layout";
import Login from "../Pages/Login";
import ProfileContainer from "../UserProfile/ProfileContainer";
import Home from "../pages/Home";
import ResetPassword from "../pages/Reset";
import Myaccount from "../UserProfile/SidebarPages/MyAccount";
import AddProfile from "../UserProfile/SidebarPages/AddProfile";
import Admincontainer from "../admin/Admincontainer";
import Register from "../pages/Register";
import UploadPhoto from "../UserProfile/SidebarPages/UploadPhoto";
import CreateAlbum from "../admin/Album/Createalbum";
import AlbumContainer from "../AlbumLandingPage/AlbumContainer";
import Album from "../AlbumLandingPage/AlbumPages/Album";

export let MyMap = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/resetpassword",
        element: <ResetPassword />,
      },
      {
        path:"/Album",
        element:<AlbumContainer/>,
        children:[
          {
            index: true,
            element:<Album />
          }
        ]
      },

      {
        path: "/profile",
        element: <ProfileContainer />,
        children: [
          {
            path:"myaccount",
            element: <Myaccount  />,
          },
          {
            path: "/profile/addprofile",
            element: <AddProfile />,
          },
          {
            path: "/profile/uploadPhoto",
            element: <UploadPhoto />,
          },
        ],
      },

      {
        path: "/admin",
        element: <Admincontainer />,
        children: [
          {
            index: true,
            element: <CreateAlbum />,
          },
        ],
      },
      
    ],
  },
]);