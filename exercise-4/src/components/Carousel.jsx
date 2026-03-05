import React from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import { useState } from "react";
export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [current_img_index, setcurrent_img_index]= useState("0")
  /* You will need to hanle the click on left and right button */
  function clickonleft(){
  setcurrent_img_index((last) => last==0 ? images.length-1 : last-1);
  
}  /* You will need to manage the cases when we are on the last image or first image*/
  function clickonright(){
  setcurrent_img_index((last)=>last == images.length-1 ? 0 : last+1)
  }
  return (
    <div className="carousel">
      <BsArrowLeftCircleFill
        className="arrow arrow-left"
        onClick={clickonleft}
      />

      {/* YOu will need to display the current image, not the first one.. */}
      <img
        src={images[current_img_index].src}
        alt={images[current_img_index].alt}
        className="slide"
      />

      <BsArrowRightCircleFill
        className="arrow arrow-right"
        onClick={clickonright}
      />
    </div>
  );
};
