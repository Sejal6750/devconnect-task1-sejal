import React from "react";
export const Footer = () => {
  return React.createElement(
    "footer",
    { className: "bg-cosmic-latte border-t border-dark-espresso/14 py-9" },
    React.createElement(
      "div",
      { className: "max-w-[1160px] mx-auto px-5 md:px-8" },
      React.createElement(
        "div",
        {
          className:
            "flex flex-col md:flex-row items-center justify-between gap-4 text-[0.875rem] text-dark-espresso text-center md:text-left",
        },
        React.createElement(
          "span",
          { className: "font-serif font-semibold text-base" },
          "DevConnect – Web Development Hub",
        ),
        React.createElement(
          "span",
          { className: "text-dark-espresso" },
          "Cognifyz Technologies Internship · Level 1 Task 1",
        ),
      ),
    ),
  );
};
