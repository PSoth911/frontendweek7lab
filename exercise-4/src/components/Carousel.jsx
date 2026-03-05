import React, { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [currImg,setImg]=useState(0);
  /* You will need to hanle the click on left and right button */
  
  /* You will need to manage the cases when we are on the last image or first image*/
  function prev(){
    if(currImg===0){
      setImg(images.length-1);
    }else {
      setImg(currImg-1)
    }
  }

  function next(){
    if(currImg===images.length-1){
      setImg(0);
    }else {
      setImg(currImg+1)
    }
  }

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={prev} />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[currImg].src} alt={images[currImg].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={next} />
    </div>
  );
};
