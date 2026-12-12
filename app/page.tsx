import Script from 'next/script';
import { galleryHtml } from '../content/gallery/generated.mjs';

export default function Home() {
  // The markup is generated from the checked-in portfolio catalog, not request input.
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: galleryHtml }} />
      <Script src="/gallery.js" strategy="afterInteractive" />
    </>
  );
}
