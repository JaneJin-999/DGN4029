// Card component: displays an image with a title underneath
export default function Card({ image, title }) {
  return (
    // Article container with background, rounded corners, shadow, and overflow hidden
    <article className="relative w-full bg-white/20 rounded-xl shadow-md overflow-hidden">
      {/* Image container with fixed aspect ratio (3:2) */}
      <div className="w-full aspect-[3/2]">
        {/* Responsive image that covers the container area */}
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      {/* Title text, centered and responsive font size */}
      <h3 className="text-white text-base md:text-lg font-semibold text-center px-2 py-2">
        {title}
      </h3>
    </article>
  );
}
