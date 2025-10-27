'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import type { Destination } from '../../data/destinations';
import { destinations } from '../../data/destinations';
import styles from './DestinationExplorer.module.css';

const regionLabels: Record<Destination['region'], string> = {
  europe: 'Europe',
  asia: 'Asia',
  americas: 'Americas',
  africa: 'Africa',
  oceania: 'Oceania',
  'middle-east': 'Middle East'
};

const travelStyleLabels: Record<Destination['travelStyles'][number], string> = {
  culture: 'Culture',
  outdoors: 'Outdoors',
  beach: 'Beach',
  food: 'Food',
  luxury: 'Luxury',
  budget: 'Budget',
  family: 'Family'
};

export function DestinationExplorer() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState<'all' | Destination['region']>('all');
  const [style, setStyle] = useState<'all' | Destination['travelStyles'][number]>('all');

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesSearch = `${destination.name} ${destination.country} ${destination.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesRegion = region === 'all' || destination.region === region;
      const matchesStyle = style === 'all' || destination.travelStyles.includes(style);

      return matchesSearch && matchesRegion && matchesStyle;
    });
  }, [region, search, style]);

  return (
    <section id="destinations">
      <header className={styles.header}>
        <div>
          <h2>Featured destinations</h2>
          <p>Navigate curated city guides, nature escapes, and cultural immersions tailored to your travel vibe.</p>
        </div>
        <div className={styles.controls}>
          <label className="input-control">
            <span className={styles.controlIcon}>🔍</span>
            <input
              placeholder="Search cities, regions, or experiences"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label className="input-control">
            <span className={styles.controlIcon}>🌍</span>
            <select value={region} onChange={(event) => setRegion(event.target.value as typeof region)}>
              <option value="all">All regions</option>
              {Object.entries(regionLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="input-control">
            <span className={styles.controlIcon}>✨</span>
            <select value={style} onChange={(event) => setStyle(event.target.value as typeof style)}>
              <option value="all">All styles</option>
              {Object.entries(travelStyleLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <div className="card-grid">
        {filteredDestinations.map((destination) => (
          <article key={destination.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <Image
                src={destination.image}
                alt={destination.name}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                priority
              />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.cardHeader}>
                <div>
                  <h3>{destination.name}</h3>
                  <span className={styles.subtitle}>{destination.country}</span>
                </div>
                <span className="tag">{regionLabels[destination.region]}</span>
              </div>
              <p>{destination.description}</p>
              <div className={styles.meta}>
                <span>
                  🕒 {destination.idealDuration}
                </span>
                <span>
                  ☀️ {destination.bestTime}
                </span>
              </div>
              <div className="badge-row">
                {destination.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className={styles.emptyState}>
          <h3>No matches yet</h3>
          <p>Try adjusting your filters or explore a different travel style.</p>
        </div>
      )}
    </section>
  );
}
