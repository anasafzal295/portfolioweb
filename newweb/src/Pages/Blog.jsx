import React from 'react';
import Empowering from '../Components/Empowering';

const Blog = () => {
  const posts = [
    { id: 1, title: "How to Boost SEO in 2024", date: "Jan 10, 2024", img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=400&q=80" },
    { id: 2, title: "React vs Vue: What to Choose?", date: "Jan 15, 2024", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80" },
    { id: 3, title: "Top 5 Marketing Strategies", date: "Jan 20, 2024", img: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=400&q=80" },
  ];

  return (
    <>  {/* <--- Yahan start tag lagaya */}
      
      <section className="py-16 px-4 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2E3F98] mb-8 text-center">Latest News</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
                <img src={post.img} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <span className="text-xs text-blue-500 font-semibold">{post.date}</span>
                  <h3 className="text-lg font-bold text-gray-800 my-2">{post.title}</h3>
                  <button className="text-[#2E3F98] text-sm font-medium hover:underline">Read More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Empowering/> {/* Ab ye error nahi dega */}

    </> 
  );
};

export default Blog;