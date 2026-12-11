import { getAllPosts } from "@/lib/blog";
import { getFeaturedTools, tools, toolCategories } from "@/data/tools";
import { HomeContent } from "./home-content";

export default function Home() {
  const allPosts = getAllPosts();
  const posts = allPosts.slice(0, 6);
  const featured = getFeaturedTools().slice(0, 3);
  const stats = {
    toolsCount: tools.length,
    guidesCount: allPosts.length,
    // "All" is a filter option, not a category
    categoriesCount: toolCategories.filter((c) => c !== "All").length,
  };

  return <HomeContent posts={posts} featured={featured} stats={stats} />;
}
