'use client';
import { toggleFav, useFavs } from '../lib/favs';

export default function FavButton({ id }) {
  const on = useFavs().includes(id);
  return <button className="btn line fav" id="fav" aria-pressed={on} onClick={() => toggleFav(id)}>{on ? 'Favorilerde' : 'Favoriye ekle'}</button>;
}
