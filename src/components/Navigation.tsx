import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Kezdőlap' },
    { path: '/tortenunk', label: 'Történetünk' },
    { path: '/miert-valassz-minket', label: 'Miért válassz minket?' },
    { path: '/szolgaltatasok', label: 'Szolgáltatások' },
    { path: '/elonyok', label: 'Előnyök' },
    { path: '/nichek', label: 'Kiemelt Nichek' },
    { path: '/referenciak', label: 'Referenciáink' },
    { path: '/kapcsolat', label: 'Kapcsolat' },
  ];

  return (
    null
  );
};

export default Navigation;