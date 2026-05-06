/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Essentials from "./components/Essentials";
import Philosophy from "./components/Philosophy";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Essentials />
        <Philosophy />
      </main>
      <Footer />
    </div>
  );
}
