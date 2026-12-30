import { notFound } from "next/navigation";
import EditorialArticle from "../../../components/EditorialArticle";
import { newsPosts } from "../../../data/editorial";
export function generateStaticParams(){ return newsPosts.map(post=>({slug:post.slug})); }
export default async function NewsArticle({params}){ const {slug}=await params; const post=newsPosts.find(item=>item.slug===slug); if(!post) notFound(); return <EditorialArticle post={post} posts={newsPosts} basePath="/blogs/news" kind="News"/>; }
