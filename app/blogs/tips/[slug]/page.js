import { notFound } from "next/navigation";
import EditorialArticle from "../../../components/EditorialArticle";
import { tipPosts } from "../../../data/editorial";
export function generateStaticParams(){ return tipPosts.map(post=>({slug:post.slug})); }
export default async function TipArticle({params}){ const {slug}=await params; const post=tipPosts.find(item=>item.slug===slug); if(!post) notFound(); return <EditorialArticle post={post} posts={tipPosts} basePath="/blogs/tips" kind="Tea Tips" recipe/>; }
