import React, { Component } from "react";

const SliderArrow = ({ onClick, direction = "right" }) => {
  return direction == "left" ? (
    // <svg
    // 	onClick={onClick}
    // 	className='slider-arrow'
    // 	width='32'
    // 	height='33'
    // 	viewBox='0 0 32 33'
    // 	fill='none'
    // 	xmlns='http://www.w3.org/2000/svg'
    // >
    // 	<path
    // 		d='M18 2.8094L26.8564 7.92265C28.094 8.63718 28.8564 9.95769 28.8564 11.3868V21.6132C28.8564 23.0423 28.094 24.3628 26.8564 25.0774L18 30.1906C16.7624 30.9051 15.2376 30.9051 14 30.1906L5.14359 25.0774C3.90599 24.3628 3.14359 23.0423 3.14359 21.6132V11.3868C3.14359 9.95769 3.90599 8.63718 5.14359 7.92265L14 2.8094C15.2376 2.09487 16.7624 2.09487 18 2.8094Z'
    // 		strokeWidth='2'
    // 	/>
    // 	<path
    // 		d='M17 12.5L14 16L17 19.5'
    // 		strokeWidth='2'
    // 		strokeLinecap='round'
    // 		strokeLinejoin='round'
    // 	/>
    // </svg>
    <span className="arrow-left" onClick={onClick} />
  ) : (
    // <svg
    //   className="slider-arrow"
    //   onClick={onClick}
    //   width="32"
    //   height="33"
    //   viewBox="0 0 32 33"
    //   fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
    // >
    //   <path
    //     d="M18 2.8094C16.7624 2.09487 15.2376 2.09487 14 2.8094L5.14359 7.92265C3.90599 8.63718 3.14359 9.95769 3.14359 11.3868V21.6132C3.14359 23.0423 3.90599 24.3628 5.14359 25.0773L14 30.1906C15.2376 30.9051 16.7624 30.9051 18 30.1906L26.8564 25.0773C28.094 24.3628 28.8564 23.0423 28.8564 21.6132V11.3868C28.8564 9.95769 28.094 8.63718 26.8564 7.92265L18 2.8094Z"
    //     strokeWidth="2"
    //   />
    //   <path
    //     d="M15 12.5L18 16L15 19.5"
    //     strokeWidth="2"
    //     strokeLinecap="round"
    //     strokeLinejoin="round"
    //   />
    // </svg>
    <span className="arrow-right" onClick={onClick} />
  );
};

export default SliderArrow;
