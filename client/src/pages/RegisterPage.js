import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const RegisterPage = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      await register({ fullName, email, password });
      navigate('/');
    } catch (error) {
      console.error('Failed to register', error);
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="layout-content-container flex w-full max-w-6xl flex-1 overflow-hidden rounded-xl bg-background-light dark:bg-background-dark shadow-2xl">
        <main className="grid w-full grid-cols-1 lg:grid-cols-2">
          {/* Left Panel: Branding */}
          <div className="relative hidden h-full flex-col justify-end bg-gray-900 bg-cover bg-center p-8 lg:flex" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC06EUciZCYkUYRUYl-kcFl2D6vfwBz11tKA_qgBk_ezvuod1m1NkvFysu-GLZl1qmhm3cK6umsG1jvjNpU5gji_1KGN4OHjZsfEgD91_grNDclZHE0QlBpo7rv837ZAPC0EaphrnuILOo_HiQtpwsm3tInEcQNyvxYpmikn8lhl0oXgqtLsOrH0Wh4UdUtn2wiLavnimo3NcrSIdZ-QdIjfskAFK9sT9xro5_X2ep5eo87lehBb-3R8yITy53730pAHQ-ycKT_pRpO')" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
            <div className="relative z-10 text-white">
              <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl">Your Future Starts Here.</h1>
              <p className="mt-4 text-lg text-gray-300">Build Your Career Roadmap with the power of AI.</p>
            </div>
          </div>

          {/* Right Panel: Form */}
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-12">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-8 text-center lg:hidden">
                <h1 className="text-3xl font-black leading-tight tracking-tight text-text-light dark:text-text-dark">Your Future Starts Here.</h1>
                <p className="mt-2 text-base text-text-muted-light dark:text-text-muted-dark">Welcome to your career journey.</p>
              </div>

              {/* Toggle Buttons */}
              <div className="flex h-12 w-full items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-800 p-1">
                <div className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-text-light dark:text-text-dark bg-background-light dark:bg-background-dark shadow-sm font-bold text-sm font-medium transition-all">
                  <span className="truncate">Sign Up</span>
                </div>
                <Link to="/login" className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-text-muted-light dark:text-text-muted-dark text-sm font-medium transition-all">
                  <span className="truncate">Login</span>
                </Link>
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap justify-between gap-3">
                  <p className="text-3xl font-black leading-tight tracking-tight text-text-light dark:text-text-dark">Create Your Account</p>
                </div>
                <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
                  {/* Full Name Field */}
                  <div>
                    <label className="flex flex-col flex-1 min-w-40">
                      <p className="pb-2 text-sm font-medium text-text-muted-light dark:text-text-muted-dark">Full Name</p>
                      <input className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-input-bg-light p-3 text-base font-normal leading-normal text-text-light placeholder:text-text-muted-light focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-input-bg-dark dark:text-text-dark dark:placeholder:text-text-muted-dark dark:focus:border-primary" placeholder="Enter your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    </label>
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="flex flex-col flex-1 min-w-40">
                      <p className="pb-2 text-sm font-medium text-text-muted-light dark:text-text-muted-dark">Email Address</p>
                      <input className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-input-bg-light p-3 text-base font-normal leading-normal text-text-light placeholder:text-text-muted-light focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-input-bg-dark dark:text-text-dark dark:placeholder:text-text-muted-dark dark:focus:border-primary" placeholder="Enter your email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </label>
                  </div>

                  {/* Password Field */}
                  <div>
                    <label className="flex flex-col flex-1 min-w-40">
                      <p className="pb-2 text-sm font-medium text-text-muted-light dark:text-text-muted-dark">Password</p>
                      <div className.relative flex w-full flex-1 items-stretch">
                        <input className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-input-bg-light p-3 pr-10 text-base font-normal leading-normal text-text-light placeholder:text-text-muted-light focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-input-bg-dark dark:text-text-dark dark:placeholder:text-text-muted-dark dark:focus:border-primary" placeholder="Enter your password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                        <button className="absolute inset-y-0 right-0 flex items-center pr-3 text-text-muted-light dark:text-text-muted-dark" type="button">
                          <span className="material-symbols-outlined text-xl">visibility_off</span>
                        </button>
                      </div>
                    </label>
                  </div>

                  {/* Confirm Password Field */}
                  <div>
                    <label className="flex flex-col flex-1 min-w-40">
                      <p className="pb-2 text-sm font-medium text-text-muted-light dark:text-text-muted-dark">Confirm Password</p>
                      <input className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-input-bg-light p-3 text-base font-normal leading-normal text-text-light placeholder:text-text-muted-light focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-input-bg-dark dark:text-text-dark dark:placeholder:text-text-muted-dark dark:focus:border-primary" placeholder="Confirm your password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    </label>
                  </div>

                  {/* CTA Button */}
                  <div>
                    <button type="submit" className="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-5 text-base font-bold leading-normal tracking-wide text-white transition-opacity hover:opacity-90">
                      <span className="truncate">Create Account</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RegisterPage;
