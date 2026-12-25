import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';

export function NotFoundPage() {
  return (
    <div className="bg-ivory text-ink">
      <PageHero
        lineOneStart="PAGE"
        pillAsset="dish_mocktail"
        pillAlt="Saffron Blood-Orange Fizz"
        lineOneEnd="404"
        lineTwo="NOT FOUND."
        subtitle="Looks like that table isn't on our floor plan. Head back to the dining room, explore our wood-fire menu, or reserve a seat for tonight."
        wideAsset="story_table"
        wideAlt="Ember & Oak dining table"
        decoration="chilli"
        cta={
          <>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-persimmon text-ivory px-7 py-3.5 text-sm font-semibold hover:bg-persimmon-dark transition-colors"
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-teal/30 text-teal px-6 py-3.5 text-sm font-semibold hover:bg-wheat transition-colors"
            >
              View Menu
            </Link>
            <Link
              to="/reserve"
              className="inline-flex items-center gap-2 rounded-full border border-teal/30 text-teal px-6 py-3.5 text-sm font-semibold hover:bg-wheat transition-colors"
            >
              Reserve a Table
            </Link>
          </>
        }
      />
    </div>
  );
}
