import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home, Error404, Login, Register, Profile, Search, CategoryView, Admin } from './pages';
import { Loader } from './components/shared';
import Layout from './components/Layout';
const ProductView = React.lazy(() => import('./pages/ProductView'));

const AppWithRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout component={<Home />} />} />
      <Route path="/login" element={<Layout noFooter={true} component={<Login />} />} />
      <Route path="/register" element={<Layout noFooter={true} component={<Register />} />} />
      <Route path="/profile" element={<Layout component={<Profile />} />} />
      <Route path="/search" element={<Layout component={<Search />} />} />
      <Route path="/category/:id" element={<Layout component={<CategoryView />} />} />
      <Route path="/admin" element={<Layout component={<Admin />} />} />
      <Route
        path="/prn/:name/prid/:id"
        element={
          <Suspense fallback={<Loader fullscreen />}>
            <Layout component={<ProductView />} />
          </Suspense>
        }
      />
      <Route
        path="/not-found"
        element={<Layout noFooter={true} component={<Error404 />} />}
      />
      <Route
        path="*"
        element={<Layout noFooter={true} component={<Error404 />} />}
      />
    </Routes>
  );
};

export default AppWithRouting;
