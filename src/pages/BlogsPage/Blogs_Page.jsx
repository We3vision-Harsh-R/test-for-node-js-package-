import BlogContent from "../../components/Sections_Components/Blogs_Page_Sections/BlogContent"
import BlogsCards from "../../components/Sections_Components/Blogs_Page_Sections/BlogsCards"
import "./Blogs_Page.css"

function BlogsPage() {
  return (
    <>
     <div className="blogpage-main">
       <BlogContent />
      <BlogsCards />
     </div>
    </>
  )
}

export default BlogsPage