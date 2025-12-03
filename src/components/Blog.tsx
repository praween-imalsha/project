import { Clock, Eye, Heart, User, ArrowRight, Phone, Mail, MessageCircle, Calendar } from 'lucide-react';

function Blog() {
  const blogPosts = [
    {
      id: 1,
      category: 'Business',
      tag: 'Technology',
      image: 'https://images.pexels.com/photos/7413915/pexels-photo-7413915.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'The Future of AI in 2024: What to Expect',
      excerpt: 'Explore the latest trends in artificial intelligence and understand how the technology landscape in 2024 and beyond.',
      author: 'Dr. Sarah Chen',
      readTime: '8 min read',
      views: '12,430',
      likes: '982',
      tags: ['AI', 'Machine Learning', 'Technology']
    },
    {
      id: 2,
      category: 'Business',
      tag: 'Design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Web Design Trends That Will Dominate 2024',
      excerpt: 'Discover the most innovative web design trends that will shape user experience and visual aesthetics in 2024.',
      author: 'Alex Rodriguez',
      readTime: '6 min read',
      views: '8,320',
      likes: '567',
      tags: ['Design', 'UI/UX', 'Web Development']
    },
    {
      id: 3,
      category: 'Featured',
      tag: 'Development',
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Optimizing React Performance: Best Practices',
      excerpt: 'Learn the essential techniques for optimizing React applications and improving user experience through better performance.',
      author: 'Mike Johnson',
      readTime: '10 min read',
      views: '15,686',
      likes: '1,023',
      tags: ['React', 'JavaScript', 'Performance']
    },
    {
      id: 4,
      category: 'Business',
      tag: 'Business',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Building a Successful Tech Team in 2024',
      excerpt: 'Strategies for recruiting, managing, and retaining top tech talent in a competitive market.',
      author: 'Lisa Patel',
      readTime: '7 min read',
      views: '5,234',
      likes: '432',
      tags: ['Leadership', 'Management', 'Recruitment']
    },
    {
      id: 5,
      category: 'Featured',
      tag: 'Technology',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Cybersecurity Threats and Solutions for 2024',
      excerpt: 'An in-depth look at emerging cybersecurity challenges and how businesses can protect their digital assets.',
      author: 'David Wilson',
      readTime: '9 min read',
      views: '9,878',
      likes: '765',
      tags: ['Cybersecurity', 'InfoSec', 'Technology']
    },
    {
      id: 6,
      category: 'Design',
      tag: 'Design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Mobile App Design: Creating Engaging User Experiences',
      excerpt: 'Best practices for designing mobile applications that captivate users and drive engagement.',
      author: 'Emma Taylor',
      readTime: '8 min read',
      views: '6,543',
      likes: '589',
      tags: ['Mobile Design', 'UI/UX', 'App Development']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-80 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Blog Grid</h1>
            <div className="flex items-center justify-center gap-2 text-lg">
              <span className="text-gray-300">Home</span>
              <span className="text-cyan-400">•</span>
              <span className="text-cyan-400">Blog Grid</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden group">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {post.tag}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white rounded-full p-2 flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-700" />
                    <span className="text-xs font-semibold text-slate-700">{post.readTime}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 hover:text-cyan-500 transition-colors cursor-pointer line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{post.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </div>
                    </div>
                    <button className="text-cyan-500 hover:text-cyan-600 font-semibold flex items-center gap-1 group">
                      Read More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-cyan-100 hover:text-cyan-700 transition-colors cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-cyan-500 to-blue-600">
        <div className="max-w-6xl mx-auto">
          <div className="text-center text-white mb-12">
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-white/90">
              Let's discuss your project requirements and find the perfect solution for your business. Our team is ready to help you succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
              <p className="text-white/80 mb-3 text-sm">Speak directly with our experts</p>
              <p className="text-white font-semibold">+1 (555) 123-4567</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
              <p className="text-white/80 mb-3 text-sm">Send us your detailed requirements</p>
              <p className="text-white font-semibold">contact@artecx.com</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
              <p className="text-white/80 mb-3 text-sm">Get instant response from our team</p>
              <button className="bg-white text-pink-500 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors">
                Start Chat Now
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Schedule Call</h3>
              <p className="text-white/80 mb-3 text-sm">Book a free consultation with our team</p>
              <button className="bg-white text-orange-500 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors">
                Book Now
              </button>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog;
