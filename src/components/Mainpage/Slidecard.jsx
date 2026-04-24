import { useNavigate } from "react-router-dom";
import shoppingData from "./shoppingData";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { motion } from "framer-motion";

const Slidecard = () => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    // Redirect the user to the desired page
    navigate("/all-products"); // Replace '/collections' with the actual path
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    // appendDots: (dots) => {
    //   return <ul style={{ margin: "0px" }}>{dots}</ul>;
    // },
  };
  return (
    <>
      <Slider {...settings}>
        {shoppingData.map((value, index) => {
          return (
            <div className="box d_flex top" key={index}>
              <motion.div 
                className="left"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h1>{value.title}</h1>
                <p>{value.desc}</p>
                <motion.button
                  onClick={handleButtonClick}
                  className="btn-primary"
                  aria-hidden="false"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Visit Collections
                </motion.button>
              </motion.div>
              <motion.div 
                className="right"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <img
                  src={value.cover}
                  alt="slider-image"
                  fetchpriority="high"
                />
              </motion.div>
            </div>
          );
        })}
      </Slider>
    </>
  );
};

export default Slidecard;
