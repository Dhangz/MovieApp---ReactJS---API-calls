import "./App.css";
import Favorites from "./templates/pages/Favorites";
import HomePage from "./templates/pages/HomePage";
import MovieDetails from "./templates/pages/MovieDetails";
import Login from './templates/Login';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MovieProvider } from "./contexts/MovieProvider";
import { AuthProvider } from "./contexts/AuthProvider";
import Layout from "./templates/Layout";
import PrivateRoute from "./templates/PrivateRoute";


function App() {
  
  return (
    <>
      <AuthProvider>
        <MovieProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route element={<PrivateRoute />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/movie/:movieId" element={<MovieDetails />} />
                 
                </Route>

                <Route path="/login" element={<Login />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </MovieProvider>
      </AuthProvider>
    </>
  );
}

export default App;
