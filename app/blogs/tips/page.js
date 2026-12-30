import BlogListing from "../../components/BlogListing";
import {tipPosts} from "../../data/editorial";
export default async function TipsPage({searchParams}){const q=await searchParams;const page=Math.min(2,Math.max(1,Number(q?.page)||1));return <BlogListing title="Tea Tips" posts={tipPosts} basePath="/blogs/tips" intro="Recipes and ideas for enjoying Japanese tea." kind="tips" page={page}/>;}
