'use client';

import { useEffect } from 'react';

export default function FrameHeight() {
  useEffect(() => {
    const send = () => window.parent.postMessage({ type: 'cvHeight', height: document.body.scrollHeight }, '*');
    const observer = new ResizeObserver(send);
    observer.observe(document.body);
    send();
    return () => observer.disconnect();
  }, []);

  return null;
}
