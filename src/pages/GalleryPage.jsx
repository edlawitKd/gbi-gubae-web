import { GalleryVertical, Heart } from "lucide-react";
import useFavorites from "../hooks/useFavorites";
import BottomNav from "../components/BottomNav";

export default function GalleryPage() {
  const { toggleFavorite, isFavorite } = useFavorites("favoritePhotos");

  const photos = [
    { id: "image1", src: "src/images/gc.jpg", label: "GC ምርቃት 2017" },
    { id: "image2", src: "src/images/amanuel2.jpg", label: "አጋፔ 2017" },
      { id: "image3", src: "src/images/agape.jpg", label: "amanuel 2017" },
    { id: "image4", src: "src/images/tmket.jpg", label: "ጥምቀት 2017" },
  ];

  return (
    <section className="p-4">
      <div className="flex items-center space-x-2 text-primary mb-4">
        <GalleryVertical className="w-5 h-5" />
        <h2 className="text-lg font-bold">Recent Photos</h2>
      </div>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {photos.map(({ id, src, label }) => (
          <div
            key={id}
            className="relative bg-white shadow rounded-lg overflow-hidden hover:shadow-md transition"
          >
            <img src={src} alt={label} className="w-full h-48 object-cover" />
            <div className="p-2 text-center">
              <p className="text-sm text-primary font-medium">{label}</p>
            </div>
            <button
              onClick={() => toggleFavorite({ id, src, label })}
              className="absolute top-2 right-2 text-primary"
            >
              <Heart fill={isFavorite(id) ? "#5f0113" : "none"} />
            </button>
          </div>
        ))}
      </div>
      <BottomNav/>
    </section>
  );
}
