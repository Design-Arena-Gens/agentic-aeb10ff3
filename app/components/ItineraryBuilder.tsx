'use client';

import { useMemo, useState } from 'react';
import { destinations } from '../../data/destinations';
import styles from './ItineraryBuilder.module.css';

type TravelPace = 'relaxed' | 'balanced' | 'immersive';

type ItineraryDay = {
  title: string;
  experiences: string[];
};

type ItineraryTemplate = Record<TravelPace, ItineraryDay[]>;

const itineraryTemplates: Record<string, ItineraryTemplate> = {
  kyoto: {
    relaxed: [
      {
        title: 'Day 1 - Heritage Kyoto',
        experiences: ["Stroll through the Philosopher's Path", 'Tea ceremony in Gion', 'Private kaiseki dinner']
      },
      {
        title: 'Day 2 - Gardens & Craft',
        experiences: ['Zen meditation at Kennin-ji', 'Kimono textile workshop', 'Evening at Pontocho Alley']
      }
    ],
    balanced: [
      {
        title: 'Day 1 - Timeless Temples',
        experiences: ['Sunrise at Fushimi Inari', 'Sake tasting in Fushimi', 'Night walk in Higashiyama']
      },
      {
        title: 'Day 2 - Mountains & Markets',
        experiences: ['Arashiyama bamboo grove cycle', 'Lunch at Nishiki Market', 'Soak in Kurama onsen']
      },
      {
        title: 'Day 3 - Day trip to Nara',
        experiences: ['Visit Todaiji', 'Feed the sacred deer', 'Craft coffee crawl']
      }
    ],
    immersive: [
      {
        title: 'Day 1 - Sacred Kyoto',
        experiences: ['Sunrise photography at Kiyomizu-dera', 'Tea farm visit in Wazuka', 'Kaiseki with chef briefing']
      },
      {
        title: 'Day 2 - Artisan immersion',
        experiences: ['Gold leaf workshop', 'Private garden tour', 'Evening jazz at Jittoku']
      },
      {
        title: 'Day 3 - Insightful escapes',
        experiences: ['Art island of Naoshima day trip', 'Onboard bento tasting', 'Nightcap at hidden sake bar']
      }
    ]
  },
  lisbon: {
    relaxed: [
      {
        title: 'Day 1 - Old Lisbon',
        experiences: ['Brunch in Alfama', 'Tram 28 scenic loop', 'Sunset miradouro picnic']
      },
      {
        title: 'Day 2 - Coastal Ease',
        experiences: ['Morning surf lesson in Carcavelos', 'Seafood lunch in Cascais', 'Wine bar evening in Chiado']
      }
    ],
    balanced: [
      {
        title: 'Day 1 - City Layers',
        experiences: ['Tiles workshop at LX Factory', 'Time Out Market tasting tour', 'Fado performance night']
      },
      {
        title: 'Day 2 - Sintra Spell',
        experiences: ['Pena Palace early access', 'Quinta da Regaleira exploration', 'Sunset at Azenhas do Mar']
      },
      {
        title: 'Day 3 - Atlantic Breeze',
        experiences: ['Bike the riverside', 'Belém pastry crawl', 'Sailboat cruise on the Tagus']
      }
    ],
    immersive: [
      {
        title: 'Day 1 - Creative Pulse',
        experiences: ['Graça street art walk', 'Design-forward atelier visits', "Chef's table dinner"]
      },
      {
        title: 'Day 2 - Insider Sintra',
        experiences: ['Exclusive palace access', 'Forest sound bath', 'Wine pairing at local quinta']
      },
      {
        title: 'Day 3 - Iberian Culinary Lab',
        experiences: ['Market-to-table cooking class', 'Craft gin distillery tour', 'Rooftop DJ set']
      }
    ]
  }
};

const defaultTemplate: ItineraryTemplate = {
  relaxed: [
    {
      title: 'Day 1 - Soft Landing',
      experiences: ['Check-in & slow city walk', 'Local café tasting', 'Sunset viewpoint']
    },
    {
      title: 'Day 2 - Signature highlight',
      experiences: ['Guided highlight experience', 'Hands-on workshop', 'Evening at a local favorite']
    }
  ],
  balanced: [
    {
      title: 'Day 1 - Get oriented',
      experiences: ['Guided overview tour', 'Iconic landmark visit', 'Street food crawl']
    },
    {
      title: 'Day 2 - Dive deeper',
      experiences: ['Neighborhood immersion', 'Nature mini-escape', 'Nightlife discovery']
    },
    {
      title: 'Day 3 - Nearby excursion',
      experiences: ['Day trip to a nearby gem', 'Hands-on cultural class', 'Chef recommendation dinner']
    }
  ],
  immersive: [
    {
      title: 'Day 1 - Insider access',
      experiences: ['Private behind-the-scenes experience', 'Lunch with a local expert', 'Twilight photography walk']
    },
    {
      title: 'Day 2 - Slow travel immersion',
      experiences: ['Craft or culinary apprenticeship', 'Wellness or nature reset', 'Night market or jazz bar']
    },
    {
      title: 'Day 3 - Signature excursion',
      experiences: ['Sunrise or sunset field trip', 'Meaningful community activity', 'Tasting menu finale']
    },
    {
      title: 'Day 4 - Departure ease',
      experiences: ['Spa or thermal soak', 'Final artisan shopping', 'Airport transfer with snacks']
    }
  ]
};

export function ItineraryBuilder() {
  const [selectedDestination, setSelectedDestination] = useState(destinations[0].id);
  const [pace, setPace] = useState<TravelPace>('balanced');

  const template = useMemo(() => {
    return itineraryTemplates[selectedDestination] ?? defaultTemplate;
  }, [selectedDestination]);

  return (
    <section id="itineraries" className={styles.wrapper}>
      <header className={styles.header}>
        <div>
          <h2>Craft a signature itinerary</h2>
          <p>
            Choose a destination and tailor the pace. We'll map out an experience-rich flow you can refine with your concierge team.
          </p>
        </div>
        <div className={styles.inputGroup}>
          <label className="input-control">
            <span>📍</span>
            <select value={selectedDestination} onChange={(event) => setSelectedDestination(event.target.value)}>
              {destinations.map((destination) => (
                <option key={destination.id} value={destination.id}>
                  {destination.name}, {destination.country}
                </option>
              ))}
            </select>
          </label>
          <label className="input-control">
            <span>⚡</span>
            <select value={pace} onChange={(event) => setPace(event.target.value as TravelPace)}>
              <option value="relaxed">Relaxed</option>
              <option value="balanced">Balanced</option>
              <option value="immersive">Immersive</option>
            </select>
          </label>
        </div>
      </header>

      <div className={styles.timeline}>
        {template[pace].map((day) => (
          <article key={day.title} className={styles.dayCard}>
            <header>
              <span className={styles.dot} />
              <div>
                <h3>{day.title}</h3>
                <p>{destinations.find((item) => item.id === selectedDestination)?.name} signature flow</p>
              </div>
            </header>
            <ul>
              {day.experiences.map((experience) => (
                <li key={experience}>{experience}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <footer className={styles.footer}>
        <div>
          <h4>Need concierge support?</h4>
          <p>Tap into our 24/7 chat team to personalize transfers, dining, or VIP access in minutes.</p>
        </div>
        <a className="button-primary" href="mailto:hello@globetrek.studio">
          Connect with a curator
        </a>
      </footer>
    </section>
  );
}
