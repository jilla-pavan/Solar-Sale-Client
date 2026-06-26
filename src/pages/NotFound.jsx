import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { SunDim, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 Page Not Found | SunVolt Energy Solutions</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="min-h-screen bg-premiumBg flex items-center justify-center pt-20 pb-12">
        <div className="max-w-md w-full px-6 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 text-secondary animate-pulse-soft">
            <SunDim className="w-8 h-8" />
          </div>

          <h1 className="font-heading font-extrabold text-4xl text-primary mb-3">404</h1>
          <h2 className="font-heading font-bold text-lg text-primary mb-4">Page Not Found</h2>
          
          <p className="text-sm text-muted leading-relaxed mb-8">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>

          <Button to="/" variant="primary" className="gap-2 px-8">
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Home</span>
          </Button>
        </div>
      </section>
    </>
  );
};

export default NotFound;
