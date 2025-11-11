
import React from 'react';
import { ClockIcon } from './icons/ClockIcon';

interface PendingApprovalScreenProps {
  onApprove: () => void;
}

const PendingApprovalScreen: React.FC<PendingApprovalScreenProps> = ({ onApprove }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <ClockIcon className="w-20 h-20 text-yellow-400 mb-6" />
      <h1 className="text-4xl font-bold text-white mb-2">Almost There!</h1>
      <p className="text-lg text-gray-300 max-w-lg mb-8">
        Your account has been created successfully and is now pending approval from an administrator. You'll be able to access the gallery once approved.
      </p>
      <div className="mt-4 p-4 bg-gray-800 rounded-lg border border-dashed border-gray-600">
        <h3 className="font-semibold text-white">For Demo Purposes Only</h3>
        <p className="text-sm text-gray-400 mb-3">In a real application, an admin would approve you from a dashboard.</p>
        <button
          onClick={onApprove}
          className="px-6 py-2 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 focus:ring-offset-gray-900"
        >
          Simulate Admin Approval
        </button>
      </div>
    </div>
  );
};

export default PendingApprovalScreen;
