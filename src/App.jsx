import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Courses from './pages/Courses.jsx'
import Lesson from './pages/Lesson.jsx'
import Train from './pages/Train.jsx'
import Progression from './pages/Progression.jsx'
import Legal from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cours" element={<Courses />} />
        <Route path="/cours/:lessonId" element={<Lesson />} />
        <Route path="/entrainement" element={<Train />} />
        <Route path="/entrainement/:skillId" element={<Train />} />
        <Route path="/progression" element={<Progression />} />
        <Route path="/informations/:docId" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
