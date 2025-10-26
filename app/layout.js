import './globals.css';

export const metadata = {
  title: 'Bike Explorer',
  description: 'Discover bicycles, components, and rides built with love.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
