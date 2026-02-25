import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import MainLayout from '../layouts/MainLayout';

const Profile = lazy(() => import('../pages/Profile.jsx'));
const About = lazy(() => import('../pages/About.jsx'));
const Contact = lazy(() => import('../pages/Contact.jsx'));
const Feature = lazy(() => import('../pages/Feature.jsx'));
const NotFoundPage = lazy(() => import('../pages/NotFound.jsx'));

const Counter = lazy(() => import('../pages/Counter.jsx'));
const Timer = lazy(() => import('../pages/Timer.jsx'));
const InputFocus = lazy(() => import('../pages/InputFocus.jsx'));
const SumCalculator = lazy(() => import('../pages/SumCalculator.jsx'));
const CallbackExample = lazy(() => import('../pages/CallbackExample.jsx'));
const UserList = lazy(() => import('../pages/UserList.jsx'));

const PageLoader = () => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontSize: '16px',
      color: '#666',
    }}
  >
    페이지를 불러오는 중...
  </div>
);

export default function AppRouter() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* MainLayout을 Layout Route로 사용 */}
            <Route path='/' element={<MainLayout />}>
            <Route index element={<Profile />} /> {/* '/' 경로 */}
            <Route path='about' element={<About />} />
            <Route path='contact' element={<Contact />} />
            <Route path='feature' element={<Feature />} />
            {/* React Hooks 실습 페이지 라우팅 */}
            <Route path='state' element={<Counter />} />
            <Route path='effect' element={<Timer />} />
            <Route path='ref' element={<InputFocus />} />
            <Route path='memo' element={<SumCalculator />} />
            <Route path='callback' element={<CallbackExample />} />
            <Route path='custom' element={<UserList />} />
            <Route path='*' element={<NotFoundPage />} /> {/* 404 */}
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}