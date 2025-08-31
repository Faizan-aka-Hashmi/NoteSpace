import React, { useRef } from "react";
import Card from "./Card";

const Foreground = () => {
  const ref = useRef(null);
  const data = [
    {
      description: "I loved the way he coded",
      filesize: "0.9mb",
      closeOrAvailable: true,
      close: false,
      tag: {
        isopen: true,
        tagTitle: "Upload",
        tagColor: "blue",
      },
    },
    {
      description: "I loved the way he coded",
      filesize: "0.9mb",
      closeOrAvailable: true,
      close: false,
      tag: {
        isopen: true,
        tagTitle: "Download Now",
        tagColor: "green",
      },
    },
    {
      description: "I loved the way he coded",
      filesize: "0.9mb",
      closeOrAvailable: true,
      close: true,
      tag: {
        isopen: false,
        tagTitle: "Download Now",
        tagColor: "green",
      },
    },
  ];
  return (
      <div
        ref={ref}
        className="fixed w-full index-[3] top-0 left-0 h-full bg-sky-200/200 flex gap-7 flex-wrap p-5"
      >
        {data.map((item) => (
          <Card data={item}  reference={ref} />
        ))}
      </div>
  );
};

export default Foreground;
