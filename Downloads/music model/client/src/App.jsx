import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Music, Play, Layers, Sparkles, Youtube, Cloud, Heart, LayoutGrid, Library, CheckCircle2 } from 'lucide-react';

const App = () => {
  const [query, setQuery] = useState('Progressive House');
  const [tracks, setTracks] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [view, setView] = useState('search'); // 'search' or 'collection'
  const [loading, setLoading] = useState(false);
  const [activeTrack, setActiveTrack] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [toast, setToast] = useState(null);
  const [animatingId, setAnimatingId] = useState(null);

  const fetchFavorites = async () => {
    try {
      const { data } = await axios.get('/api/favorites');
      setFavorites(data);
    } catch (err) {
      console.error('Error fetching favorites:', err);
    }
  };

  const searchTracks = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setView('search');
    try {
      const { data } = await axios.get(`/api/search?q=${query}`);
      setTracks(data);
      setRecommendations([]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (e, track) => {
    e.stopPropagation();
    const trackId = track.trackId || track.id;
    const isFav = favorites.some(f => f.trackId === trackId);
    
    try {
      if (isFav) {
        await axios.delete(`/api/favorites/${trackId}`);
        setFavorites(favorites.filter(f => f.trackId !== trackId));
        showToast('Removed from collection', 'info');
      } else {
        const payload = {
          trackId: trackId,
          title: track.title,
          artist: track.user?.username || track.artist,
          artwork_url: track.artwork_url,
          platform: track.platform
        };
        const { data } = await axios.post('/api/favorites', payload);
        setFavorites([...favorites, data]);
        
        // Trigger animation and toast
        setAnimatingId(trackId);
        showToast('Added to your collection!', 'success');
        setTimeout(() => setAnimatingId(null), 500);
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
      showToast('Action failed. Try again.', 'error');
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getRecommendations = async (track) => {
    try {
      const id = track.trackId || track.id;
      const { data } = await axios.get(`/api/recommendations?trackId=${id}&platform=${track.platform}`);
      setRecommendations(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleTrackClick = (track) => {
    setActiveTrack(track);
    if (track.platform === 'soundcloud') {
      getRecommendations(track);
    } else {
      setRecommendations([]);
    }
  };

  useEffect(() => {
    searchTracks();
    fetchFavorites();
  }, []);

  const displayTracks = view === 'search' ? tracks : favorites;

  return (
    <div className="app-container">
      <header className="hero">
        <div className="hero-nav">
          <button 
            className={`nav-btn ${view === 'search' ? 'active' : ''}`} 
            onClick={() => setView('search')}
          >
            <LayoutGrid size={18} /> Discover
          </button>
          <button 
            className={`nav-btn ${view === 'collection' ? 'active' : ''}`} 
            onClick={() => { setView('collection'); fetchFavorites(); }}
          >
            <Library size={18} /> My Collection
          </button>
        </div>

        <div className="hero-content">
          <h1>Discover <span>Music</span></h1>
          {view === 'search' ? (
            <>
              <p>Search across SoundCloud and YouTube for the best Progressive House vibes.</p>
              <form onSubmit={searchTracks} className="search-bar">
                <Search className="search-icon" size={20} />
                <input 
                  type="text" 
                  value={query} 
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search genre or artist..."
                />
                <button type="submit">Exploration</button>
              </form>
            </>
          ) : (
            <p>You have {favorites.length} tracks in your personal collection.</p>
          )}
        </div>
      </header>

      <main className="content">
        {loading ? (
          <div className="loader">Searching the sonic waves...</div>
        ) : (
          <div className="grid-container">
            <section className="results-section">
              <h2><Music size={20} /> {view === 'search' ? 'Results' : 'Your Favorites'}</h2>
              <div className="track-grid">
                {displayTracks.map((track) => {
                  const id = track.trackId || track.id;
                  const isFav = favorites.some(f => f.trackId === id);
                  return (
                    <div 
                      key={`${track.platform}-${id}`} 
                      className={`track-card ${activeTrack?.trackId === id || activeTrack?.id === id ? 'active' : ''}`}
                      onClick={() => handleTrackClick(track)}
                    >
                      <div className="art-container">
                        <img src={track.artwork_url?.replace('large', 't500x500') || 'https://via.placeholder.com/500'} alt={track.title} />
                        <div className="platform-badge">
                          {track.platform === 'youtube' ? <Youtube size={14} color="#ff0000" /> : <Cloud size={14} color="#ff5500" />}
                        </div>
                        <button 
                          className={`fav-btn ${isFav ? 'active' : ''} ${animatingId === id ? 'animating' : ''}`}
                          onClick={(e) => toggleFavorite(e, track)}
                        >
                          <Heart size={16} fill={isFav ? "white" : "none"} />
                        </button>
                        <div className="play-overlay"><Play fill="white" size={24} /></div>
                      </div>
                      <div className="track-info">
                        <h3 dangerouslySetInnerHTML={{ __html: track.title }}></h3>
                        <p>{track.user?.username || track.artist}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {activeTrack && (
              <aside className="sidebar">
                <div className="player-wrapper">
                  <h3>Now Previewing</h3>
                  {activeTrack.platform === 'soundcloud' ? (
                    <iframe 
                      width="100%" 
                      height="166" 
                      scrolling="no" 
                      frameBorder="no" 
                      allow="autoplay" 
                      src={`https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/${activeTrack.trackId || activeTrack.id}&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`}
                    ></iframe>
                  ) : (
                    <iframe 
                      width="100%" 
                      height="200" 
                      src={`https://www.youtube.com/embed/${activeTrack.trackId || activeTrack.id}?autoplay=0`} 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    ></iframe>
                  )}
                </div>

                {activeTrack.platform === 'soundcloud' && (
                  <div className="recommendations">
                    <h3><Sparkles size={18} /> Recommended for you</h3>
                    <div className="rec-list">
                      {recommendations.length > 0 ? recommendations.map((track) => (
                        <div key={track.id} className="rec-item" onClick={() => handleTrackClick(track)}>
                          <img src={track.artwork_url || 'https://via.placeholder.com/50'} alt={track.title} />
                          <div>
                            <h4>{track.title}</h4>
                            <p>{track.user?.username}</p>
                          </div>
                        </div>
                      )) : <p className="empty-msg">Select a track to see similar vibes</p>}
                    </div>
                  </div>
                )}
              </aside>
            )}
          </div>
        )}
      </main>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

const Toast = ({ message, type }) => (
  <div className="toast-container">
    <div className={`toast ${type}`}>
      <CheckCircle2 size={18} />
      <span>{message}</span>
    </div>
  </div>
);

export default App;
