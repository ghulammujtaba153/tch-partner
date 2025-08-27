import React from 'react';
import OrganizationStats from './organization/OrganizationStats'; 

const OrganizationManagement = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Organization Overview</h1>
        <p className="text-gray-600">Monitor and track organization performance metrics</p>
      </div>
      
      <OrganizationStats />
    </div>
  );
};

export default OrganizationManagement;
