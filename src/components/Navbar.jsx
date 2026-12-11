import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks, profile } from '../data';
import { close, menu } from '../assets';

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);

  return (
    <nav
      className={`${styles.paddingX} fixed left-1 right-1
       top-1 z-10
      flex w-auto items-center rounded-md bg-black/60 py-2 xxs:h-[12vh]`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive('');
            window.scrollTo(0, 0);
          }}>
          {profile.logo && (
            <img
              src={profile.logo}
              alt="logo"
              className="sm:w-[50px] sm:h-[50px] w-[45px] h-[45px] object-contain"
            />
          )}
          {profile.logoText && (
            <span className="text-timberWolf font-inter font-semibold tracking-tight sm:text-[22px] text-[20px]">
              {profile.logoText}
            </span>
          )}
        </Link>
        <ul className="list-none hidden sm:flex flex-row gap-10 mt-2">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${active === nav.title ? 'text-french' : 'text-timberWolf'
                } hover:text-taupe text-[15px] font-medium font-inter 
                tracking-wide cursor-pointer nav-links`}
              onClick={() => setActive(nav.title)}>
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        {/* mobile */}
        <div className="sm:hidden flex flex-1 w-full justify-end items-center">
          {toggle ? (
            <div
              className={`fixed inset-0 z-30 h-[100dvh] w-full overflow-y-auto bg-black/60 p-6 menu ${
                toggle ? 'menu-open' : 'menu-close'
                }`}>
              <div className="flex justify-end">
                <img
                  src={close}
                  alt="close"
                  className="w-[22px] h-[22px] object-contain cursor-pointer invert"
                  onClick={() => setToggle(!toggle)}
                />
              </div>
              <ul
                className="mt-5 flex list-none flex-col items-start gap-3">
                {navLinks.map((nav) => (
                  <li
                    key={nav.id}
                    className={`${active === nav.title ? 'text-french' : 'text-timberWolf'
                      } text-[30px] font-semibold font-inter
                      tracking-normal cursor-pointer`}
                    onClick={() => {
                      setToggle(!toggle);
                      setActive(nav.title);
                    }}>
                    <a href={`#${nav.id}`}>{nav.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <img
              src={menu}
              alt="menu"
              className="w-[34px] h-[34px] object-contain cursor-pointer invert"
              onClick={() => setToggle(!toggle)}
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
