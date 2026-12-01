"use client";

import { useState, type DragEvent } from 'react';
import EntityImage from '@/components/EntityImage';
import { units } from '@/lib/data/units';

const tiers = ['S+', 'S', 'A', 'B', 'C'] as const;
type Destination = typeof tiers[number] | 'pool';
type Rankings = Partial<Record<string, Destination>>;
const storageKey = 'acx-tier-list';
const dragType = 'application/x-acx-champion';

function loadRankings(): Rankings {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    return Object.fromEntries(units.flatMap(({ slug }) =>
      tiers.includes(data?.[slug]) ? [[slug, data[slug]]] : []
    ));
  } catch {
    return {};
  }
}

export default function TierBoard() {
  const [rankings, setRankings] = useState<Rankings>({});
  const [selected, setSelected] = useState('');
  const [activeZone, setActiveZone] = useState<Destination | null>(null);
  const [status, setStatus] = useState('');

  function move(slug: string, destination: Destination) {
    const unit = units.find(entry => entry.slug === slug);
    if (!unit) return;
    setRankings(current => ({ ...current, [slug]: destination }));
    setSelected('');
    setActiveZone(null);
    setStatus(unit.name + (destination === 'pool' ? ' returned to pool.' : ' moved to ' + destination + '.'));
  }

  function allowDrop(event: DragEvent, destination: Destination) {
    if (!event.dataTransfer.types.includes(dragType)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setActiveZone(destination);
  }

  function zone(destination: Destination) {
    const entries = units.filter(unit => (rankings[unit.slug] ?? 'pool') === destination);
    return <div className="tierDrop" data-active={activeZone === destination}
      onDragOver={event => allowDrop(event, destination)}
      onDragLeave={event => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setActiveZone(null);
      }}
      onDrop={event => {
        event.preventDefault();
        setActiveZone(null);
        move(event.dataTransfer.getData(dragType), destination);
      }}>
      {entries.map(unit => <button key={unit.slug} type="button" draggable
        className="tierPortrait" aria-label={unit.name} aria-pressed={selected === unit.slug}
        onClick={() => setSelected(current => current === unit.slug ? '' : unit.slug)}
        onDragStart={event => {
          event.dataTransfer.setData(dragType, unit.slug);
          event.dataTransfer.effectAllowed = 'move';
          const portrait = event.currentTarget.querySelector('img');
          if (portrait?.complete && portrait.naturalWidth > 0) {
            const { width, height } = portrait.getBoundingClientRect();
            event.dataTransfer.setDragImage(portrait, width / 2, height / 2);
          } else {
            const preview = document.createElement('canvas');
            preview.width = 58;
            preview.height = 58;
            const context = preview.getContext('2d');
            if (context) {
              context.fillStyle = '#302044';
              context.fillRect(0, 0, 58, 58);
              context.fillStyle = '#fff';
              context.font = 'bold 18px sans-serif';
              context.textAlign = 'center';
              context.fillText(unit.name.split(' ').map(word => word[0]).slice(0, 2).join(''), 29, 35);
            }
            event.dataTransfer.setDragImage(preview, 29, 29);
          }
        }}
        onDragEnd={() => setActiveZone(null)}>
        <EntityImage group="champions" name={unit.name} slug={unit.slug}/>
        <span className="tierTooltip" aria-hidden="true">{unit.name}</span>
      </button>)}
      {!entries.length && <span className="tierEmpty">Drop champions here</span>}
    </div>;
  }

  return <section className="tierBoard" aria-label="Personal champion ranking">
    <h2>Build your tier list</h2>
    <p>Drag a champion into a tier, or select a champion and press a tier label.</p>
    <div className="tierBoardRows">
      {tiers.map((tier, index) => <div className={'tierRow tier' + index} key={tier}>
        <button type="button" className="tierLabel" onClick={() => move(selected, tier)}
          aria-label={'Move selected champion to ' + tier} aria-disabled={!selected}>{tier}</button>
        {zone(tier)}
      </div>)}
    </div>
    <div className="tierPoolHeading">
      <h2>Unranked champions</h2>
      {selected && <button type="button" onClick={() => move(selected, 'pool')}>Return to pool</button>}
    </div>
    {zone('pool')}
    <div className="tierActions">
      <button type="button" onClick={() => {
        try {
          localStorage.setItem(storageKey, JSON.stringify(rankings));
          setStatus('Saved on this device.');
        } catch {
          setStatus('Could not save on this device.');
        }
      }}>Save locally</button>
      <button type="button" onClick={() => {
        setRankings(loadRankings());
        setSelected('');
        setStatus('Loaded saved rankings.');
      }}>Load saved</button>
      <button type="button" onClick={() => {
        setRankings({});
        setSelected('');
        setStatus('Board reset.');
      }}>Reset board</button>
    </div>
    <p aria-live="polite">{selected ? 'Selected: ' + units.find(unit => unit.slug === selected)?.name : status}</p>
  </section>;
}
