import Link from "next/link";
export default function EditorialArticle({post,posts,basePath,kind="News",recipe=false}){
 const index=posts.findIndex(x=>x.slug===post.slug),older=posts[index+1],newer=posts[index-1],related=posts.filter(x=>x.slug!==post.slug);
 const shareUrl=`https://tea-hatoha.com${basePath}/${post.slug}`;
 return <main className={`editorial-article-page ${recipe?"recipe-article-page":"news-article-page"}`}>
 <div className="editorial-banner" style={{backgroundImage:`linear-gradient(rgba(0,0,0,.18),rgba(0,0,0,.18)),url("${post.image}")`}}/>
 <div className="editorial-article-layout"><article className="editorial-article">
 <h1>{post.title}</h1><div className="article-tags"><span>{recipe?"TEA TIPS":"NEWS"}</span><span>{recipe?"RECIPE":"HATOHA"}</span></div>
 <p className="editorial-meta">Posted by <strong>HATOHAStaff</strong> on {post.date}</p>
 {recipe&&<div className="recipe-video-link"><iframe src={`https://www.youtube-nocookie.com/embed/${post.youtubeId}`} title={`${post.shortTitle} recipe video`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>}
 <p className="editorial-lead">{post.excerpt}</p>
 {recipe?<><h2>Ingredients Required</h2><ul>{post.ingredients.map(x=><li key={x}>{x}</li>)}</ul><h2>How to Make It</h2><ol>{post.steps.map(x=><li key={x}>{x}</li>)}</ol><p>Would you like to try it together?</p><div className="recipe-product"><Link href="/products/organic-matcha"><img src="/images/product-lineup.jpg" alt="Japanese tea product"/></Link><Link href="/products/organic-matcha">＜From Lattes to Tea Ceremonies＞ Organic Matcha from Kyoto</Link></div><Link className="outline-link return-archive" href="/blogs/hint">BACK TO TEA TIPS →</Link></>:post.paragraphs.map((p,i)=><p key={i}>{p}</p>)}
 <div className="article-share"><a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/svgs/brands/facebook-f.svg" alt=""/>Share</a><a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/svgs/brands/twitter.svg" alt=""/>Tweet</a></div>
 <div className="older-post-area">{older?<Link href={`${basePath}/${older.slug}`} className="older-post-button">← OLDER POST</Link>:<span/>}{newer?<Link href={`${basePath}/${newer.slug}`} className="newer-post-button">NEWER POST →</Link>:<span/>}</div>
 </article><aside className="editorial-sidebar"><section className="editorial-sidebar-tags"><h2>Tags</h2><div><span>{recipe?"TEA TIPS":"NEWS"}</span><span>{recipe?"RECIPE":"HATOHA"}</span></div></section><h2>Other {kind}</h2>{related.map(item=><Link href={`${basePath}/${item.slug}`} className="sidebar-post" key={item.slug}><img src={item.image} alt=""/><span>{item.title}</span></Link>)}</aside></div></main>;
}
