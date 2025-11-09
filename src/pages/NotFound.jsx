import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import React from 'react';

const NotFound = () => {
  return (
    <div className="w-[60%] m-auto flex flex-col justify-center items-center mt-20 text-center">
      <img
        src="/not found.png" 
        alt="Not Found"
        className="mb-4 w-full max-w-sm"
      />
      <Link to="/">
        <Button variant="ghost">
          Go to <Home /> Page
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;
