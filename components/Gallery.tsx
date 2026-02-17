"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

const Gallery = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  const images = [
    { src: "/school_event_1.png", alt: "Cultural Event" },
    { src: "/school_event_2.png", alt: "Science Lab" },
    { src: "/school_building.png", alt: "School Building" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-foreground font-serif">
        <span className="text-gradient">छायाचित्र दालन</span> (Gallery)
      </h2>
      <div className="glass rounded-2xl p-4 shadow-2xl">
        <Slider {...settings} className="rounded-xl overflow-hidden">
          {images.map((img, index) => (
            <div key={index} className="relative h-[300px] md:h-[500px] w-full outline-none">
              <div className="relative w-full h-full">
                 <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover rounded-xl"
                 />
                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <p className="text-white text-lg font-semibold">{img.alt}</p>
                 </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Gallery;
