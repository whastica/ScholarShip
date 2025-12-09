import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { PrivateRoute } from './PrivateRoute';

// Pages
import { LandingPage } from '../pages/LandingPage';
import { Login } from '../pages/Login';
import { ScholarshipList } from '../pages/ScholarshipList';
import  ScholarshipDetail from '../pages/ScholarshipDetail';
import { StudentDashboard } from '../pages/StudentDashboard';
import { StudentProfile } from '../pages/StudentProfile';
import { UniversityDashboard } from '../pages/UniversityDashboard';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes with MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/scholarships" element={<ScholarshipList />} />
        <Route path="/scholarships/:id" element={<ScholarshipDetail />} />
      </Route>

      {/* Auth Route (no layout) */}
      <Route path="/login" element={<Login />} />

      {/* Protected Student Routes with DashboardLayout */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/dashboard"
          element={
            <PrivateRoute allowedUserTypes={['student']}>
              <StudentDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute allowedUserTypes={['student']}>
              <StudentProfile />
            </PrivateRoute>
          }
        />
      </Route>

      {/* Protected University Routes with DashboardLayout */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/university/dashboard"
          element={
            <PrivateRoute allowedUserTypes={['university']}>
              <UniversityDashboard />
            </PrivateRoute>
          }
        />
      </Route>

      {/* 404 Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};