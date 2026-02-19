"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

interface Blog {
  _id: string
  blogTitle: string
  blogDescription: string
  image: string
  createdAt: string
  updatedAt: string
}

interface BlogResponse {
  status: boolean
  message: string
  data: Blog[]
  totalCount?: number
}

export function BlogListing() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const blogsPerPage = 3

  useEffect(() => {
    fetchBlogs()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage])

  const fetchBlogs = async () => {
    try {
      setLoading(true)
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/blog?page=${currentPage}&limit=${blogsPerPage}`,
      )
      const data: BlogResponse = await response.json()

      if (data.status) {
        setBlogs(data.data)
        setTotalCount(data.totalCount || data.data.length)
      }
    } catch (error) {
      console.error("Error fetching blogs:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const stripHtml = (html: string) => {
    const tmp = document.createElement("div")
    tmp.innerHTML = html
    return tmp.textContent || tmp.innerText || ""
  }

  const totalPages = Math.ceil(totalCount / blogsPerPage)
  const startResult = (currentPage - 1) * blogsPerPage + 1
  const endResult = Math.min(currentPage * blogsPerPage, totalCount)

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="container">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-64 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const featuredBlog = blogs[0]
  const sidebarBlogs = blogs.slice(1)

  return (
    <div>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Featured Blog */}
          <div className="lg:col-span-2">
            {featuredBlog && (
              <div className="overflow-hidden border-0 shadow-none">
                <div className="relative h-64 md:h-80 rounded-lg">
                  <Image
                    src={featuredBlog.image || "/placeholder.svg"}
                    alt={featuredBlog.blogTitle}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <div className="mt-5">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span>{formatDate(featuredBlog.createdAt)}</span>
                    <span>•</span>
                    <span>Blog</span>
                  </div>
                  <Link href={`/blog/${featuredBlog._id}`}>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 hover:text-blue-600 transition-colors cursor-pointer">
                      {featuredBlog.blogTitle}
                    </h1>
                  </Link>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {stripHtml(featuredBlog.blogDescription).substring(0, 200)}...
                  </p>
                  <Link href={`/blog/${featuredBlog._id}`}>
                    <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-800">
                      Read More →
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar with smaller blog cards */}
          <div className="space-y-10">
            {sidebarBlogs.map((blog) => (
              <div key={blog._id} className="overflow-hidden">
                <div className="relative h-36">
                  <Image
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.blogTitle}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span>{formatDate(blog.createdAt)}</span>
                    <span>•</span>
                    <span>Blog</span>
                  </div>
                  <Link href={`/blog/${blog._id}`}>
                    <h3 className="font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors cursor-pointer line-clamp-2">
                      {blog.blogTitle}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {stripHtml(blog.blogDescription).substring(0, 100)}...
                  </p>
                  <Link href={`/blog/${blog._id}`}>
                    <Button variant="link" className="p-0 h-auto text-sm text-blue-600 hover:text-blue-800 mt-2">
                      Read More →
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {startResult} to {endResult} of {totalCount} results
            </div>
            <div className="flex items-center gap-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    className={`w-8 h-8 p-0 ${
                      currentPage === pageNum
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </Button>
                )
              })}
              {totalPages > 5 && (
                <>
                  <span className="text-gray-400">...</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-8 h-8 p-0 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                    onClick={() => setCurrentPage(totalPages)}
                  >
                    {totalPages}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
