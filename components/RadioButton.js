import React from "react";
const RadioButton = (props) => {
  const { children, name, ...rest } = props;
  return (
    <label
      htmlFor={children}
      className="custom-radio-control flex items-center mr-4 text-sm"
    >
      <input type="radio" id={children} name={name} {...rest}></input>
      <span className="custom-radio-control-handle"></span>
      {children}
    </label>
  );
};

export default RadioButton;
