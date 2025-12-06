import React, { useState } from "react";

const galleryImages = [
  "/Screenshot_20251011-193956.jpg",
  "/Screenshot_20251015-005501.jpg",
  "/Screenshot_20251015-013647.jpg",
  "/Screenshot_20251018-022630.jpg",
  "/Screenshot_20251018-022937.jpg",
  "/Screenshot_20251018-023440.jpg",
  "/Screenshot_20251018-024401.jpg",
  "/Screenshot_20251019-181712.jpg",
  "/Screenshot_20251027-172512.jpg",
  "/Screenshot_20251031-184725.jpg"
]

const Gallery: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const displayImages = [
        ...galleryImages,
        ...galleryImages,
        ...galleryImages
    ];

    return (
        <section id="gallery" className="py-32 bg-[#050505] overflow-hidden">
            <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                        Testimoni 
                    </h2>
                    <p className="text-zinc-500 text-sm">
                        Desain & Pengembangan
                    </p>
                </div>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full py-10">
                <div className="flex w-max animate-scroll gap-8 hover:[animation-play-state:paused]">
                    {displayImages.map((src, index) => (
                        <div
                            key={index}
                            className="w-[300px] md:w-[400px] aspect-[4/3] relative cursor-pointer group overflow-hidden bg-zinc-900"
                            onClick={() => setSelectedImage(src)}
                        >
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                            <img
                                src={src}
                                alt={`Project ${index}`}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-700 ease-out"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Minimal Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 md:p-12 animate-fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
                        <img
                            src={selectedImage}
                            alt="Full size"
                            className="max-w-full max-h-full object-contain shadow-2xl"
                        />
                        <button className="absolute top-4 right-4 md:-top-8 md:-right-8 text-white/50 hover:text-white text-sm tracking-widest transition-colors">
                            TUTUP
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Gallery;
