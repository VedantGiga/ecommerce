import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';

const About = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Header />
      <main className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="container-custom py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="heading-display text-4xl md:text-6xl lg:text-7xl mb-8">
              Our Story
            </h1>
            <p className="body-large text-muted-foreground leading-relaxed">
              Founded in 2020, Atelier represents the intersection of timeless design 
              and contemporary fashion. We believe in creating pieces that transcend 
              seasons and trends.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-cream dark:bg-muted/30 py-16 md:py-24">
          <div className="container-custom">
            <h2 className="heading-display text-2xl md:text-3xl mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              <div>
                <h3 className="font-semibold text-lg mb-4">Quality First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every piece is crafted with meticulous attention to detail, using 
                  only the finest materials sourced from trusted suppliers worldwide.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-4">Sustainable Practice</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We're committed to reducing our environmental footprint through 
                  responsible sourcing, ethical manufacturing, and eco-friendly packaging.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-4">Timeless Design</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our designs are created to last beyond fleeting trends, offering 
                  versatile pieces that become staples in your wardrobe.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="container-custom py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-display text-2xl md:text-3xl mb-6">
                The Team Behind Atelier
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our team is a diverse group of designers, artisans, and fashion 
                enthusiasts united by a shared passion for exceptional craftsmanship 
                and innovative design.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From our design studio to our partner workshops, every person 
                involved in creating Atelier pieces shares our commitment to 
                quality and sustainability.
              </p>
            </div>
            <div className="aspect-[4/3] bg-sand dark:bg-muted rounded-sm"></div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="bg-foreground text-background py-16 md:py-24">
          <div className="container-custom text-center max-w-3xl mx-auto">
            <h2 className="heading-display text-2xl md:text-4xl mb-6">
              "Fashion should be a reflection of who you are, not who you're told to be."
            </h2>
            <p className="text-background/70">— Atelier Founder</p>
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
};

export default About;
