import React from 'react';
import { Routes, Route } from 'react-router-dom';
import UserRegister from '../pages/auth/UserRegister';
import UserLogin from '../pages/auth/UserLogin';
import PartnerRegister from '../pages/auth/PartnerRegister';
import PartnerLogin from '../pages/auth/PartnerLogin';
import Home from '../pages/general/Home';
import CreateFoodPartner from '../pages/food-partner/CreateFoodPartner';
import Profile from '../pages/food-partner/Profile';
import Saved from '../pages/general/Saved';

import { SavedProvider } from '../pages/general/SavedContext';

const AppRoutes = () => {
  return (

    <SavedProvider>
    <Routes>
      <Route path='/user/register' element={<UserRegister />} />
      <Route path='/user/login' element={<UserLogin />} />
      <Route path='/food-partner/register' element={<PartnerRegister />} />
      <Route path='/food-partner/login' element={<PartnerLogin />} />

      <Route path='/' element={<Home />} />
      <Route path='/saved' element={<Saved />} />
      <Route path='/create-food' element={<CreateFoodPartner />} />
      <Route path='/food-partner/:id' element={<Profile />} />
    </Routes>
  </SavedProvider>
  );
};

export default AppRoutes;