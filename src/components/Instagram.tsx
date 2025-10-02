import React from 'react';
import './Instagram.css';

const Instagram: React.FC = () => {
  // Mock Instagram posts data
  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1622286346003-c2e9ba4ff116?w=300&h=300&fit=crop',
      likes: 245,
      caption: 'Fresh fade for the weekend ✂️ #MadClippers #FreshCut'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&h=300&fit=crop',
      likes: 189,
      caption: 'Classic pompadour style 💫 #ClassicCuts #Style'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=300&h=300&fit=crop',
      likes: 312,
      caption: 'Beard game strong 🔥 #BeardTrim #MadClippers'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1622286346003-c2e9ba4ff116?w=300&h=300&fit=crop',
      likes: 167,
      caption: 'Hot towel shave perfection ✨ #HotTowelShave'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&h=300&fit=crop',
      likes: 203,
      caption: 'Another satisfied customer 😊 #HappyClient'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=300&h=300&fit=crop',
      likes: 278,
      caption: 'Texture and style combined 🎯 #TexturedCut'
    }
  ];

  return (
    <section id="instagram" className="instagram section">
      <div className="container">
        <h2 className="section-title">Follow Our Work</h2>
        <p className="section-subtitle">
          See our latest cuts and styles on Instagram
        </p>
        
        <div className="instagram-header">
          <div className="instagram-profile">
            <div className="profile-avatar">
              <i className="fab fa-instagram"></i>
            </div>
            <div className="profile-info">
              <h3>@madclippers</h3>
              <p>Professional Barber Shop</p>
              <div className="profile-stats">
                <span><strong>2.5K</strong> followers</span>
                <span><strong>890</strong> posts</span>
              </div>
            </div>
          </div>
          
          <button 
            className="follow-btn"
            onClick={() => window.open('https://instagram.com/madclippers', '_blank')}
          >
            <i className="fab fa-instagram"></i>
            Follow Us
          </button>
        </div>

        <div className="instagram-grid">
          {instagramPosts.map((post) => (
            <div key={post.id} className="instagram-post">
              <div className="post-image">
                <img src={post.image} alt="Instagram post" />
                <div className="post-overlay">
                  <div className="post-stats">
                    <span className="likes">
                      <i className="fas fa-heart"></i>
                      {post.likes}
                    </span>
                  </div>
                </div>
              </div>
              <div className="post-caption">
                {post.caption}
              </div>
            </div>
          ))}
        </div>

        <div className="instagram-cta">
          <h3>Want to see more?</h3>
          <p>Follow us on Instagram for daily updates and inspiration</p>
          <button 
            className="cta-button primary"
            onClick={() => window.open('https://instagram.com/madclippers', '_blank')}
          >
            <i className="fab fa-instagram"></i>
            Follow @madclippers
          </button>
        </div>
      </div>
    </section>
  );
};

export default Instagram;
