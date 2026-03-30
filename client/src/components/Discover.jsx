const playlists = [
  {
    title: "Happy Hits",
    tracks: "70 tracks",
    date: "2015",
    img: "https://picsum.photos/200?1"
  },
  {
    title: "Calm Piano",
    tracks: "200 tracks",
    date: "2018",
    img: "https://picsum.photos/200?2"
  },
  {
    title: "Relaxation",
    tracks: "93 tracks",
    date: "2016",
    img: "https://picsum.photos/200?3"
  },
  {
    title: "Piano Meditation",
    tracks: "220 tracks",
    date: "2016",
    img: "https://picsum.photos/200?4"
  },
  {
    title: "Chill Hits",
    tracks: "50 tracks",
    date: "2016",
    img: "https://picsum.photos/200?5"
  },
  {
    title: "Feel Good Acoustic",
    tracks: "50 tracks",
    date: "2021",
    img: "https://picsum.photos/200?6"
  },
  {
    title: "LoFi Girl - Beats",
    tracks: "474 tracks",
    date: "2019",
    img: "https://picsum.photos/200?7"
  },
  {
    title: "Deep House 2026",
    tracks: "150 tracks",
    date: "2020",
    img: "https://picsum.photos/200?8"
  },
    {
    title: "LoFi Girl - Beats",
    tracks: "474 tracks",
    date: "2019",
    img: "https://picsum.photos/200?7"
  },
    {
    title: "LoFi Girl - Beats",
    tracks: "474 tracks",
    date: "2019",
    img: "https://picsum.photos/200?7"
  },
];

export default function Discover() {
  return (
    <div className="px-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-1">Discover</h1>
      <p className="text-gray-400 mb-3">
        Explore sonic realms with our Discover feature.
      </p>

      {/* DIVIDER LINE */}
<div className="border-b border-gray-800 mb-4"></div>

      {/* GRID */}
      <div className="grid grid-cols-5 gap-4">

        {playlists.map((item, index) => (
          <div
            key={index}
            className="bg-[#100F0F] p-3 rounded-lg hover:bg-[#1e293b] transition cursor-pointer group"
          >

            {/* IMAGE */}
            <div className="relative">
              <img
                src={item.img}
                alt={item.title}
                className="rounded-md w-full h-[140px] object-cover"
              />

              {/* HOVER PLAY BUTTON */}
              <button className="absolute bottom-2 right-2 bg-pink-500 p-2 rounded-full opacity-0 group-hover:opacity-100 transition">
                ▶
              </button>
            </div>

            {/* TEXT */}
            <h3 className="mt-3 text-sm font-medium">
              {item.title}
            </h3>

            <p className="text-xs text-gray-400">
              {item.tracks} • {item.date}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}