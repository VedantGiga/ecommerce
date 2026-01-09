import { Link } from 'react-router-dom';

const CollectionBanner = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <span className="heading-small text-muted-foreground">
            The Philosophy
          </span>
          <h2 className="heading-large">
            Less, But Better
          </h2>
          <p className="body-large text-muted-foreground max-w-xl mx-auto">
            We believe in the power of restraint. Each piece is designed to become a lasting part of your wardrobe, transcending seasons and trends.
          </p>
          <Link to="/collections" className="btn-secondary inline-flex">
            Explore Collections
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CollectionBanner;
