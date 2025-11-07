import React from "react";
const Background = () => (
  <>
    <div className="absolute -z-10 inset-0 bg-primary" />
    <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_25%_25%,#333_0%,transparent_50%)]" />
    <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,transparent_25%,#e5ff0020_25%,#e5ff0020_50%,transparent_50%,transparent_75%,#e5ff0020_75%)] bg-[length:10px_10px]" />
  </>
);

export default Background;
