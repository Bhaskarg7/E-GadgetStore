import { useState } from "react";
import "./Reviews.css";

const reviews = [
  {
    img: "./assets/reviews/pic-1.png",
    name: "Arjun Munda",
    text: "Best place for buying smartphones and accessories.",
    rating: 4.5,
  },
  {
    img: "./assets/reviews/pic-2.png",
    name: "Meena Bind",
    text: "Great deals on laptops with excellent customer support.",
    rating: 4.5,
  },
  {
    img: "./assets/reviews/pic-3.png",
    name: "Amit Ranjan",
    text: "Wide variety of iPhones at competitive prices.",
    rating: 4.5,
  },
  {
    img: "./assets/reviews/pic-4.png",
    name: "Suman Sharma",
    text: "Top-notch quality and fast delivery of electronic gadgets.",
    rating: 4.5,
  },
  {
    img: "./assets/reviews/pic-5.png",
    name: "Pankaj Kumar",
    text: "Best place to buy the latest tech products with warranty support.",
    rating: 4.5,
  },
  {
    img: "./assets/reviews/pic-6.png",
    name: "Roshni Kumar",
    text: "This is my go-to store for all my electronics needs. Excellent service!",
    rating: 4.5,
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-10 px-5 text-center" id="reviews">
      <h1 className="text-3xl font-bold mb-6">Client's <span className="text-yellow-500">Review</span></h1>
      <div className="relative w-full max-w-lg mx-auto">
        <button onClick={prevSlide} className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full">◀</button>
        <div className="p-5 shadow-lg border rounded-lg text-center">
          <img src={reviews[currentIndex].img} alt={reviews[currentIndex].name} className="w-20 h-20 rounded-full mx-auto" />
          <div className="mt-4">
            <p className="text-gray-600 text-lg">{reviews[currentIndex].text}</p>
            <h3 className="text-xl font-semibold mt-2">{reviews[currentIndex].name}</h3>
            <div className=" rate flex justify-center mt-2 text-yellow-500 text-xl">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i}>{i + 0.5 < reviews[currentIndex].rating ? "★" : "☆"}</span>
                
              ))}
              
            </div>
          </div>
        </div>
        <button onClick={nextSlide} className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full">▶</button>
      </div>
    </section>
  );
}
