"use client";
import xss from "xss";

interface Props {
  content: string;
}

const ContentViewer = ({ content }: Props) => {
  const cleanHTML = xss(content);
  return (
    <div
      className=" container text-base font-thin leading-[120%] space-y-1 text-[#444444]
"
      dangerouslySetInnerHTML={{
        __html: cleanHTML,
      }}
    />
  );
};

export default ContentViewer;
