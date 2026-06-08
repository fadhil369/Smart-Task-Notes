export default function Head() {
  return (
    <>
      <meta name="theme-color" content="#000000" />
      <link rel="manifest" href="/manifest.json" />

      <link rel="icon" href="/icons/icon-192x192.png" sizes="192x192" />
      <link rel="icon" href="/icons/icon-512x512.png" sizes="512x512" />
      <link rel="apple-touch-icon" href="/icons/icon-152x152.png" />

      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="application-name" content="Smart Task Notes" />

      {/* PWA meta for modern Android */}
      <meta name="theme-color" content="#000000" />
    </>
  );
}
