import React from 'react';
import { VenueCard } from '../../components/Venue/VenueCard';

export const VenueSection: React.FC = () => {
  return (
    <section id="venue" className="py-5 sm:py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <VenueCard />
      </div>
    </section>
  );
};
