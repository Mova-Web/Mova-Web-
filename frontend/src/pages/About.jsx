import { Helmet } from 'react-helmet-async';

const About = () => (
  <div className="container-page py-16 max-w-2xl">
    <Helmet><title>About — Aldine & Co.</title></Helmet>
    <p className="eyebrow mb-2">Our Story</p>
    <h1 className="font-display text-4xl mb-8">A Shop Built Around the Shelf</h1>
    <div className="space-y-5 text-stone leading-relaxed">
      <p>
        Aldine & Co. began as a single shelf of books its founders couldn't bear to lend out. It has since
        grown into a small, deliberately limited catalog — every title read cover to cover by our editorial
        team before it earns a place in the shop.
      </p>
      <p>
        We don't chase bestseller lists. We chase books people keep, re-read, and pass down. If that sounds
        like your kind of shelf, we hope you'll stay a while.
      </p>
    </div>
  </div>
);

export default About;
