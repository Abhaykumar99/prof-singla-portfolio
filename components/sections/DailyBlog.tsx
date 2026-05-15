import { client } from '@/sanity/lib/client';
import BlogCard from '@/components/ui/BlogCard';
import SectionTitle from '@/components/ui/SectionTitle';

// Revalidate every 60 seconds so Next.js fetches new content regularly
export const revalidate = 60; 

export default async function DailyBlog() {
  // Calculate the timestamp for 24 hours ago
  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  // GROQ Query: Fetch blogs where publishedAt is greater than 24 hours ago
  // ordered by newest first
  const query = `*[_type == "dailyBlog" && publishedAt > $timeAgo] | order(publishedAt desc)`;
  
  let blogs = [];
  try {
    blogs = await client.fetch(query, { timeAgo: twentyFourHoursAgo });
  } catch (error) {
    console.error("Error fetching blogs from Sanity:", error);
    // If sanity isn't configured yet, we just swallow the error and show nothing
  }

  // If there are no recent blogs, we completely hide this section!
  if (!blogs || blogs.length === 0) {
    return null;
  }

  return (
    <section className="py-24 bg-background relative" id="daily-blog">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionTitle 
          title="Daily Insights & Vlogs" 
          subtitle="Recent thoughts and updates from the last 24 hours." 
          centered 
        />
        
        <div className="mt-16 space-y-12">
          {blogs.map((blog: any) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      </div>

      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-surface blur-[120px] rounded-full pointer-events-none opacity-50" />
    </section>
  );
}
