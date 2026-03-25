import React, { Component } from "react";
const Container = ({ children, className }) => {
  return <div className={`p-6 lg:px-12 lg:py-8 ${className}`}>{children}</div>;
};

export default Container;
