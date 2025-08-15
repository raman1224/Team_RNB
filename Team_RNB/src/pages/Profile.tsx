import * as React from 'react';

const Profile: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">My Profile</h1>
      <p className="mb-6 text-gray-700 dark:text-gray-300">
        View and edit your personal information, account settings, and learning progress.
      </p>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <p>Profile details go here...</p>
      </div>
    </div>
  );
};

export default Profile;
