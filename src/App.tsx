import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { MainLayout } from './layouts/MainLayout';
import { About } from './pages/About';
import { Books } from './pages/Books';
import { Contact } from './pages/Contact';
import { CourseDetails } from './pages/CourseDetails';
import { Courses } from './pages/Courses';
import { Help } from './pages/Help';
import { Home } from './pages/Home';
import { LiveClasses } from './pages/LiveClasses';
import { Materials } from './pages/Materials';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetails />} />
          <Route path="/live-classes" element={<LiveClasses />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/books" element={<Books />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
