"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { TestimonialsSection } from "@/components/Home/TestimonialsSection";
import RelatedProducts from "./RelatedProducts";

interface Blog {
  _id: string;
  blogTitle: string;
  blogDescription: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

interface BlogResponse {
  status: boolean;
  message: string;
  data: Blog;
}

interface BlogPostProps {
  id: string | string[];
}

export function BlogDetails({ id }: BlogPostProps) {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/blog/${id}`
      );
      const data: BlogResponse = await response.json();

      if (data.status) {
        setBlog(data.data);
      }
    } catch (error) {
      console.error("Error fetching blog:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div>
        <div className="container">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-24 mb-8"></div>
            <div className="h-64 md:h-96 bg-gray-200 rounded-lg mb-8"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Blog not found
          </h1>
          <Link href="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blogs
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="container pt-10">
        {/* Back button */}
        <Link href="/blog">
          <Button variant="ghost" className="mb-8 p-0 hover:bg-transparent">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blogs
          </Button>
        </Link>

        {/* Hero Image */}
        <div className="relative h-64 md:h-96 mb-8 rounded-lg overflow-hidden">
          <Image
            src={blog.image || "/placeholder.svg"}
            alt={blog.blogTitle}
            fill
            className="object-cover"
          />
        </div>

        {/* Blog Content */}
        <article className="prose prose-lg max-w-none">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
            <span>{formatDate(blog.createdAt)}</span>
            <span>•</span>
            <span>Blog</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 leading-tight">
            {blog.blogTitle}
          </h1>

          {/* Blog Description - HTML content from React Quill */}
          <div
            className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.blogDescription }}
          />
        </article>
      </div>

      <div>
        <RelatedProducts />
      </div>

      <div>
        <TestimonialsSection />
      </div>
    </div>
  );
}
