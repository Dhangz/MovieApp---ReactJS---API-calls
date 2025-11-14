import "./App.css";
import Favorites from "./templates/pages/Favorites";
import HomePage from "./templates/pages/HomePage";
import SearchMovies from "./templates/pages/SearchMovies";
import MovieDetails from "./templates/pages/MovieDetails";
import Login from './templates/Login';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MovieProvider } from "./contexts/MovieProvider";
import { AuthProvider } from "./contexts/AuthProvider";
import Layout from "./templates/Layout";
import PrivateRoute from "./templates/PrivateRoute";
// import './js/toggle.js'

function App() {
  
  return (
    <>
      <AuthProvider>
        <MovieProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route exact element={<PrivateRoute />}>
                  <Route exact path="/" element={<HomePage />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/movie/:movieId" element={<MovieDetails />} />
                  <Route path="/:search" element={<SearchMovies />} />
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
