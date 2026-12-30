import BlogListing from "../../components/BlogListing";
import {newsPosts} from "../../data/editorial";
export default async function NewsPage({searchParams}){const q=await searchParams;const page=Math.min(2,Math.max(1,Number(q?.page)||1));return <BlogListing title="News" posts={newsPosts} basePath="/blogs/news" intro="News, announcements and updates from Japanese Tea Shop HATOHA." kind="news" page={page}/>;}
