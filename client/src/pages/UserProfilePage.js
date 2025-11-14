import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const UserProfilePage = () => {
  const { user, token } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    fullName: '',
    educationLevel: '',
    experienceLevel: '',
    preferredCareerTrack: '',
    skills: [],
    experienceOrProjects: '',
    careerInterests: [],
    cvText: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullname || '',
        educationLevel: user.educationlevel || '',
        experienceLevel: user.experiencelevel || '',
        preferredCareerTrack: user.preferredcareertrack || '',
        skills: user.skills || [],
        experienceOrProjects: user.experienceorprojects || '',
        careerInterests: user.careerinterests || [],
        cvText: user.cvtext || '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('/api/users/profile', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Profile updated successfully');
    } catch (error) {
      console.error('Failed to update profile', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 md:p-8">
          <div>
            <h2 className="text-text-light-primary dark:text-text-dark-primary text-xl font-bold leading-tight">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <label className="flex flex-col">
                <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal pb-2">Full Name</p>
                <input name="fullName" value={formData.fullName} onChange={handleChange} className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light-primary dark:text-text-dark-primary focus:outline-none focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-12 placeholder:text-text-light-secondary dark:placeholder:text-text-dark-secondary px-4 text-base font-normal leading-normal" />
              </label>
              {/* Add other form fields here, similar to the fullName field */}
            </div>
          </div>
          <div className="flex justify-end gap-4 mt-12 border-t border-border-light dark:border-border-dark pt-6">
            <button type="submit" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal">
              <span className="truncate">Save Changes</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default UserProfilePage;
