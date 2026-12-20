import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Donate from './pages/Donate';
import DonationSuccess from './pages/DonationSuccess';
import Contact from './pages/Contact';
import Events from './pages/Events';
import Accounts from './pages/Accounts';
import Management from './pages/Management'; // Change to lowercase
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/donation/success" element={<DonationSuccess />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/events" element={<Events />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/management" element={<Management />} />{" "}
            {/* Add this route */}
            <Route
              path="*"
              element={
                <section className="mx-auto max-w-7xl px-4 py-20 text-center">
                  <h1 className="font-serif text-3xl font-bold text-gray-900">
                    Page not found
                  </h1>
                  <p className="mt-4 text-gray-600">
                    We could not find this page. Please contact us for
                    information.
                  </p>
                  <a
                    href="/contact"
                    className="mt-6 inline-block rounded-full bg-gray-900 px-6 py-3 text-white"
                  >
                    Contact us
                  </a>
                </section>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;