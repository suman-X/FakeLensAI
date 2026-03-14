import { Shield, Image, Video, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isImage = location.pathname.includes('image');
  const isVideo = location.pathname.includes('video');
  const isAnalysis = isImage || isVideo;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'h-[60px] bg-background/95 backdrop-blur-[10px] border-border'
          : 'h-20 bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Left: Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 group focus-protocol active-press"
        >
          <div className="relative">
            <Shield className="w-7 h-7 text-primary transition-transform duration-300 group-hover:rotate-90" />
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ boxShadow: '0 0 20px rgba(0,240,255,0.4)' }} />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-foreground">
              VERITAS
            </span>
            <span className="font-mono text-[10px] text-muted-foreground tracking-widest -mt-1">
              PROTOCOL v2.4.1
            </span>
          </div>
        </button>

        {/* Center: System status (desktop) */}
        <div className="hidden lg:flex items-center gap-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
            <span className="text-muted-foreground">SYSTEM: <span className="text-foreground">ONLINE</span></span>
          </div>
          <div className="w-px h-5 bg-border" />
          <span className="text-muted-foreground">MODEL: <span className="text-foreground">EFFICIENTNET-B7</span></span>
          <div className="w-px h-5 bg-border" />
          <span className="text-muted-foreground">QUEUE: <span className="text-foreground">0</span></span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Mode toggle */}
          {isAnalysis && (
            <div className="hidden sm:flex surface-1 rounded-sm p-0.5">
              <button
                onClick={() => navigate('/image')}
                className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono font-medium transition-all duration-300 active-press ${
                  isImage ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Image className="w-3.5 h-3.5" />
                IMAGE
              </button>
              <button
                onClick={() => navigate('/video')}
                className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono font-medium transition-all duration-300 active-press ${
                  isVideo ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                VIDEO
              </button>
            </div>
          )}

          {/* Authenticate button (desktop) */}
          <button className="hidden sm:flex items-center px-4 py-2 rounded-sm border border-primary text-primary text-xs font-mono font-medium transition-all duration-150 hover:bg-primary hover:text-primary-foreground active-press focus-protocol">
            AUTHENTICATE
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="sm:hidden p-2 text-muted-foreground hover:text-foreground transition-colors focus-protocol"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden bg-background/98 backdrop-blur-xl border-t border-border animate-fade-in">
          <div className="px-4 py-6 flex flex-col gap-4">
            <div className="flex gap-2">
              <button
                onClick={() => { navigate('/image'); setMobileOpen(false); }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-sm surface-1 text-xs font-mono active-press"
              >
                <Image className="w-4 h-4" /> IMAGE
              </button>
              <button
                onClick={() => { navigate('/video'); setMobileOpen(false); }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-sm surface-1 text-xs font-mono active-press"
              >
                <Video className="w-4 h-4" /> VIDEO
              </button>
            </div>
            <button className="w-full px-4 py-3 rounded-sm border border-primary text-primary text-xs font-mono font-medium hover:bg-primary hover:text-primary-foreground active-press">
              AUTHENTICATE
            </button>
            <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground pt-2 border-t border-border">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
              SYSTEM: ONLINE
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
