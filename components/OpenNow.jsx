'use client';
import { useEffect, useState } from 'react';

export default function OpenNow() {
  const [text, setText] = useState('');
  useEffect(() => {
    const t = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }));
    setText(t.getDay() && t.getHours() >= 9 && t.getHours() < 19 ? "Şu an açığız, 19.00'a kadar bekleriz." : 'Şu an kapalıyız.');
  }, []);
  return <strong>{text}</strong>;
}
