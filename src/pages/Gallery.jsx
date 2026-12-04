const images = [
  "https://picsum.photos/id/10/300/200",
  "https://picsum.photos/id/20/300/200",
  "https://picsum.photos/id/30/300/200",
  "https://picsum.photos/id/40/300/200",
];

export default function Gallery() {
  return (
    <div className="page">
      <h1>Gallery</h1>
      <div className="gallery">
        {images.map((src, index) => (
          <img key={src} src={src} alt={`Gallery item ${index + 1}`} />
        ))}
      </div>
    </div>
  );
}
