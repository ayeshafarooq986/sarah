import React, { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

type Props = { children: ReactNode };

const Layout = ({ children }: Props) => {
  return (
    <html lang="en">
      <body>
        <header className="bg-indigo-600 text-white p-4">
          <nav className="flex gap-6 justify-center">
            <Link href="/">Home</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-indigo-600 text-white p-4 text-center">
          © 2025 Coursera.org Clone
        </footer>
      </body>
    </html>
  );
};

export default Layout;
