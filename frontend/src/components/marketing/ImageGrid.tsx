import SectionHeader from './SectionHeader';

// Distinct healthy-meal photos (Unsplash). Keep every entry unique.
const images = [
  { src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=75', alt: 'Fresh salad bowl with avocado and vegetables' },
  { src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=75', alt: 'High-protein bowl with tofu, egg and vegetables' },
  { src: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=800&q=75', alt: 'Oatmeal bowls topped with berries and kiwi' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=75', alt: 'Balanced plate of grilled meat and vegetables' },
  { src: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=75', alt: 'Chickpea and vegetable power bowl' },
  { src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=75', alt: 'Breakfast bowl with egg, avocado and greens' },
  { src: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=75', alt: 'Layered salad jar for meal prep' },
  { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=75', alt: 'Colourful mixed salad with seeds' },
];

const ImageGrid = () => (
  <section
    id="gallery"
    style={{
      background: 'radial-gradient(circle at top, rgba(0, 216, 255, 0.08), transparent 55%)',
      padding: '80px 24px',
    }}
  >
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <SectionHeader
        label="Eat well"
        title="Real food, real progress."
        description="Balanced, colourful meals that fit your calorie goals — log any of them in seconds."
        align="center"
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
          marginTop: 48,
        }}
      >
        {images.map((img) => (
          <div
            key={img.src}
            style={{
              position: 'relative',
              aspectRatio: '4/3',
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: 'var(--card-shadow)',
              cursor: 'pointer',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--card-shadow)';
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ImageGrid;
