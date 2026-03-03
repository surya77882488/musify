import React from 'react';
import Profilesidebar from './ProfileSidebar';
import ProfileContent from './ProfileContent';

const ProfileContainer = () => {
  return (
    <div className="flex">
      <Profilesidebar />
      <ProfileContent />
    </div>
  );
};

export default ProfileContainer;