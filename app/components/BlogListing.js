import Link from "next/link";
export default function BlogListing({title,posts,basePath,intro,kind="news",page=1}){
 const duplicated=(kind==="news"||kind==="tips")?[...posts,...posts]:posts;
 const visible=(kind==="news"||kind==="tips")?duplicated.slice((page-1)*3,page*3):posts;
 return <main className={`editorial-page editorial-listing ${kind}-listing`}><header className="editorial-heading"><h1>{title}</h1>{intro&&<p>{intro}</p>}</header>
 <div className="editorial-list">{visible.map((post,i)=><article className="editorial-list-card" key={`${post.slug}-${i}`}>
 {kind === "tips" ? <img className="editorial-static-image" src={post.image} alt={post.title}/> : <Link className="editorial-list-image-link" href={`${basePath}/${post.slug}`}><img src={post.image} alt={post.title}/></Link>}
 <div className="editorial-list-copy"><p className="editorial-meta">{post.date}</p><h2><Link href={`${basePath}/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt}</p><Link className="read-more-button" href={`${basePath}/${post.slug}`}>READ MORE →</Link></div></article>)}</div>
 {(kind==="news"||kind==="tips")&&<nav className="pagination" aria-label={`${title} pages`}>{[1,2].map(n=><Link key={n} className={page===n?"active":""} href={`${basePath}?page=${n}`}>{n}</Link>)}</nav>}
 </main>;
}
