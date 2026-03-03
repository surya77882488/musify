import React, { useEffect, useState } from "react";

import { collection, getDocs } from "firebase/firestore";
import { _DB } from "../../backend/firebase";
// import { _DB } from "../../../Backend/Firebase";

const Album = () => {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    async function fetchAlbums() {
      try {
        const albumCollection = collection(_DB, "music_musify");
        const albumData = await getDocs(albumCollection);

        const newAlbumData = albumData.docs.map((doc) => ({
          id: doc.id, // Store the document ID
          ...doc.data(),
        }));

        console.log(newAlbumData); // Debugging
        setAlbums(newAlbumData);
      } catch (err) {
        console.error("Error fetching albums:", err);
      }
    }

    fetchAlbums();
  }, []);

  return (
    <div className="p-6">
      <header>
        <h1 className="text-3xl font-bold text-center text-pink-600">
          Music Albums
        </h1>
      </header>

      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {albums.length > 0 ? (
          albums.map((album) => (
            <div key={album.id} className="bg-slate-800 rounded-lg p-4 shadow-lg">
              <img
                src={album.Thumbnail || "/placeholder-image.jpg"} // Fallback image
                alt={album.albumtitle || "Album Cover"}
                className="w-full h-60 object-cover rounded-md"
              />
              <h2 className="text-white text-lg font-semibold mt-3">
                {album.albumtitle || "Unknown Album"}
              </h2>
            </div>
          ))
        ) : (
          <p className="text-white text-center col-span-full">No albums found.</p>
        )}
      </main>
    </div>
  );
};

export default Album;