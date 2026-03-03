import React, { useState } from "react";
import { _DB } from "../../backend/firebase";
import { addDoc, collection } from "firebase/firestore";

const CreateAlbum = () => {
  const [albumdetails, setAlbumDetails] = useState({
    albumtitle: "",
    albumdate: "",
    albumstarcast: "",
    albumdescription: "",
    albumlang: "",
    albumtype: "",
    albumthumbnail: "",
    songsCount: "",
    director: "",
    song: [],
  });

  const {
    albumtitle,
    albumdate,
    albumstarcast,
    albumdescription,
    albumlang,
    albumtype,
    albumthumbnail,
    songsCount,
    director,
  } = albumdetails;

  function handleChange(event) {
    setAlbumDetails({
      ...albumdetails,
      [event.target.name]: event.target.value,
    });
  }

  function handleThumbnailChange(e) {
    const file = e.target.files[0];
    setAlbumDetails({ ...albumdetails, albumthumbnail: file });
  }

  const [songdetails, setSongDetails] = useState([
    {
      songTitle: "",
      songSingers: "",
      songMusicDirector: "",
      songThumbnail: "",
      songAudio: "",
    },
  ]);

  function handleSongChange(e, index) {
    const { name, value } = e.target;
    const newSongdata = [...songdetails];
    newSongdata[index][name] = value;
    setSongDetails(newSongdata);
  }

  function handleSongFileChange(e, index) {
    const file = e.target.files[0];
    const name = e.target.name;
    const newSongfile = [...songdetails];
    newSongfile[index][name] = file;
    setSongDetails(newSongfile);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    let SongThumbnailResult = "";
    try {
      if (albumthumbnail) {
        const albumData = new FormData();
        albumData.append("file", albumthumbnail);
        albumData.append("upload_preset", "music_musify");
        albumData.append("cloud_name", "dkv2cpvin");

        const res = await fetch(
          "https://api.cloudinary.com/v1_1/dkv2cpvin/image/upload",
          {
            method: "POST",
            body: albumData,
          }
        );

        const AlbumThumbnailResult = await res.json();
        console.log(AlbumThumbnailResult.url);
      }

      const songData = [];
      await Promise.all(
        songdetails.map(async (song) => {
          let SongThumbnailUrl = "";
          if (song.songThumbnail) {
            const songThumbnailData = new FormData();
            songThumbnailData.append("file", song.songThumbnail);
            songThumbnailData.append("upload_preset", "music_musify");
            songThumbnailData.append("cloud_name", "dkv2cpvin");

            const res = await fetch(
              "https://api.cloudinary.com/v1_1/dkv2cpvin/upload",
              {
                method: "POST",
                body: songThumbnailData,
              }
            );

            SongThumbnailResult = await res.json();
            SongThumbnailUrl = SongThumbnailResult.url;
          }

          if (song.songAudio) {
            const songAudioData = new FormData();
            songAudioData.append("file", song.songAudio);
            songAudioData.append("upload_preset", "music_musify");
            songAudioData.append("cloud_name", "dkv2cpvin");

            const res = await fetch(
              "https://api.cloudinary.com/v1_1/dkv2cpvin/upload",
              {
                method: "POST",
                body: songAudioData,
              }
            );

            const SongAudioResult = await res.json();
            console.log(SongAudioResult.url);

            const songObjectData = {
              id: SongAudioResult.asset_id,
              url: SongAudioResult.url,
              duration: (() => {
                const seconds = Math.floor(SongAudioResult.duration);
                const minutes = Math.floor(seconds / 60);
                const remainingSeconds = seconds % 60;
                return `${minutes}:${remainingSeconds
                  .toString()
                  .padStart(2, "0")}`;
              })(),
              size:
                (SongAudioResult.bytes / (1024 * 1024)).toFixed(2) + " MB",
            };

            songData.push({
              ...songObjectData,
              songTitle: song.songTitle,
              songSingers: song.songSingers,
              songMusicDirector: song.songMusicDirector,
              songThumbnail: SongThumbnailUrl,
            });
          }
        })
      );

      const payload = {
        ...albumdetails,
        songs: songData,
        Thumbnail: SongThumbnailResult.url ||""
      };

      let AlbumCollection = collection(_DB,"music_musify");
      await addDoc(AlbumCollection,payload);
      toast.success("Album Created Successfully 😌😌");

      console.log(payload);
    } catch (err) {
      console.log(err.message);
    }
  }
  

  function AddSongs() {
    setSongDetails([
      ...songdetails,
      {
        songTitle: "",
        songSingers: "",
        songMusicDirector: "",
        songThumbnail: "",
        songAudio: "",
      },
    ]);
  }

  function Removesong(index) {
    const newSongs = songdetails.filter((_, i) => i !== index);
    setSongDetails(newSongs);
  }

  return (
    <section className="w-[83vw] bg-slate-800 flex justify-center items-center flex-col p-6 overflow-auto">
      <header>
        <h1 className="text-4xl font-bold text-pink-600 pt-2 text-center mb-4">
          Create Album
        </h1>
      </header>
      <div className="w-[800px] h-full bg-slate-900 rounded-lg p-7 overflow-hidden">
        <form className="flex flex-wrap gap-4" onSubmit={handleSubmit}>
          {[
            { label: "Album Title", id: "title", name: "albumtitle", value: albumtitle, type: "text" },
            { label: "Album Date", id: "date", name: "albumdate", value: albumdate, type: "date" },
            { label: "Album StarCast", id: "cast", name: "albumstarcast", value: albumstarcast, type: "text" },
            { label: "Album Description", id: "desc", name: "albumdescription", value: albumdescription, type: "text" },
            { label: "Album Language", id: "lang", name: "albumlang", value: albumlang, type: "text" },
            { label: "Album Type", id: "type", name: "albumtype", value: albumtype, type: "text" },
            { label: "Songs Count", id: "no", name: "songsCount", value: songsCount, type: "number" },
            { label: "Director", id: "md", name: "director", value: director, type: "text" },
          ].map((input, idx) => (
            <div key={idx} className="w-full md:w-[48%]">
              <label htmlFor={input.id} className="text-gray-300 mb-1 block">
                {input.label}
              </label>
              <input
                type={input.type}
                id={input.id}
                name={input.name}
                value={input.value}
                onChange={handleChange}
                className="w-full p-2 rounded-lg border border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500"
              />
            </div>
          ))}

          <div className="w-full">
            <label htmlFor="thumbnail" className="text-gray-300 mb-1 block">
              Album Thumbnail
            </label>
            <input
              type="file"
              accept="image/*"
              id="thumbnail"
              name="albumthumbnail"
              onChange={handleThumbnailChange}
              className="w-full p-2 rounded-lg border border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500 file:px-3 px-1 file:bg-slate-500 file:rounded-md"
            />
          </div>

          <h1 className="text-2xl font-bold text-pink-600 pt-2 text-center mb-4 w-full">
            Add Songs
          </h1>

          {songdetails.map((song, index) => (
            <section
              key={index}
              className="w-full bg-slate-800 p-6 rounded-md text-white"
            >
              <div className="flex  gap-4">
                {[
                  { label: "Song Title", name: "songTitle", value: song.songTitle },
                  { label: "Singers", name: "songSingers", value: song.songSingers },
                  { label: "Music Director", name: "songMusicDirector", value: song.songMusicDirector },
                ].map((field, i) => (
                  <div className="w-full md:w-[32%]" key={i}>
                    <label htmlFor={field.name}>{field.label}</label>
                    <input  
                      type="text"
                      id={field.name}
                      name={field.name}
                      value={field.value}
                      onChange={(e) => handleSongChange(e, index)}
                      className="w-full p-2 rounded-md text-white border border-slate-200 bg-slate-600"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mt-4">
                <div className="w-full md:w-[48%]">
                  <label htmlFor="songThumbnail">Song Thumbnail</label>
                  <input
                    type="file"
                    id="songThumbnail"
                    name="songThumbnail"
                    onChange={(e) => handleSongFileChange(e, index)}
                    className="w-full p-2 rounded-md text-white border border-slate-200 bg-slate-600 file:px-3 px-1 file:bg-slate-500 file:rounded-md"
                  />
                </div>
                <div className="w-full md:w-[48%]">
                  <label htmlFor="songAudio">Song Audio</label>
                  <input
                    type="file"
                    id="songAudio"
                    name="songAudio"
                    onChange={(e) => handleSongFileChange(e, index)}
                    className="w-full p-2 rounded-md text-white border border-slate-200 bg-slate-600 file:px-3 px-1 file:bg-slate-500 file:rounded-md"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                <button
                  type="button"
                  className="p-3 bg-green-500 rounded-md text-white"
                  onClick={AddSongs}
                >
                  Add Song
                </button>
                {index > 0 && (
                  <button
                    type="button"
                    className="p-3 bg-red-500 rounded-md text-white"
                    onClick={() => Removesong(index)}
                  >
                    Remove Song
                  </button>
                )}
              </div>
            </section>
          ))}

          <button
            type="submit"
            className="w-full mt-5 bg-purple-600 hover:bg-purple-500 rounded-md text-white px-4 py-2 transition duration-300"
          >
            Add Profile
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreateAlbum;