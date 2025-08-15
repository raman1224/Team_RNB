import * as React from 'react';

const Collaboration: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Collaboration Hub</h1>
      <p className="mb-6 text-gray-700 dark:text-gray-300">
        Work together with classmates on projects, discussions, and study groups.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">Group Projects</div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">Discussion Forums</div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">Live Collaboration</div>
      </div>
    </div>
  );
};

export default Collaboration;
