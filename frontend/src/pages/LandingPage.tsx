import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import LandingNavbar from '../components/marketing/LandingNavbar';
import HeroSection from '../components/marketing/HeroSection';
import FeatureBanner from '../components/marketing/FeatureBanner';
import FeatureHighlights from '../components/marketing/FeatureHighlights';
import ImageGrid from '../components/marketing/ImageGrid';
import GoalEstimator from '../components/marketing/GoalEstimator';
import Footer from '../components/marketing/Footer';
import { useAuthStore } from '../store/authStore';

/**
 * Public landing page — the first thing every visitor sees.
 * Logged-in users skip straight to their app home.
 */
const LandingPage = () => {
  const { user, hydrated, initialize } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hydrated) {
      initialize();
    }
  }, [hydrated, initialize]);

  if (!hydrated) {
    return null;
  }

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/home'} replace />;
  }

  return (
    <div style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', overflowX: 'hidden' }}>
      <LandingNavbar variant="marketing" />
      <HeroSection
        actions={
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              style={{ padding: '14px 32px', fontSize: '1rem' }}
              onClick={() => navigate('/auth?mode=register')}
            >
              Get started — it's free
            </button>
            <button className="btn" style={{ padding: '14px 32px', fontSize: '1rem' }} onClick={() => navigate('/auth')}>
              Log in
            </button>
          </div>
        }
      />
      <FeatureBanner />
      <FeatureHighlights />
      <ImageGrid />
      <GoalEstimator />
      <section style={{ padding: '72px 24px', textAlign: 'center' }}>
        <div className="card" style={{ maxWidth: 720, margin: '0 auto', padding: '40px 24px' }}>
          <h2 style={{ marginTop: 0, fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)' }}>Ready to start tracking?</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', margin: '0 auto 24px', maxWidth: 520 }}>
            Create your free account to log meals, see your daily progress, and follow your growth over time.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ padding: '12px 28px' }} onClick={() => navigate('/auth?mode=register')}>
              Create account
            </button>
            <button className="btn" style={{ padding: '12px 28px' }} onClick={() => navigate('/auth')}>
              I already have an account
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default LandingPage;
