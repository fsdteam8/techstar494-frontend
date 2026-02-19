"use client";

import { useParams } from "next/navigation";
import { BlogDetails } from "../components/blogsDetails";

const Page = () => {
  const params = useParams();

  return (
    <div>
      <BlogDetails id={params?.slug} />
    </div>
  );
};

export default Page;
