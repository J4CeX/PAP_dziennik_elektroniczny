import React from 'react';
import { useAuth } from '../context/AuthContext';
import TeacherScheduleView from './TeacherScheduleView';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      {/* Sidebar dla nauczyciela dodamy później, narazie wyświetlamy plan */}
      <TeacherScheduleView />
    </div>
  );
};

export default TeacherDashboard;