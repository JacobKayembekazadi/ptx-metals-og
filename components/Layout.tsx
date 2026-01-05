import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ChevronUp, Twitter, Facebook, Linkedin } from 'lucide-react';
import { useNavigation } from './NavigationContext';
import { Page } from '../types';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const { navigateTo } = useNavigation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSubmenu = (name: string) => {
    setOpenSubmenu(openSubmenu === name ? null : name);
  };

  const handleNavClick = (page: Page) => {
    navigateTo(page);
    setIsMobileMenuOpen(false);
    setOpenSubmenu(null);
  };

  const navItems = [
    {
      name: 'Corporate',
      submenu: [
        { name: 'About Us', page: 'about-us' as Page },
        { name: 'Management', page: 'management' as Page },
        { name: 'Board of Directors', page: 'board' as Page },
        { name: 'Technical Advisors', page: 'advisors' as Page },
      ],
    },
    {
      name: 'Projects',
      submenu: [
        { name: 'W2 Cu-Ni-PGE', page: 'projects-w2' as Page },
        { name: 'South Timmins Mining', page: 'projects-shining' as Page },
        { name: 'Royalty Portfolio', page: 'projects-royalty' as Page },
      ],
    },
    {
      name: 'Investors',
      submenu: [
        { name: 'Stock Information', page: 'investors' as Page },
        { name: 'Corporate Presentation', page: 'investors' as Page },
        { name: 'Fact Sheet', page: 'investors' as Page },
        { name: 'Financial Statements', page: 'investors' as Page },
      ],
    },
    { name: 'News', page: 'news' as Page },
    { name: 'Contact', page: 'contact' as Page },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-gradient-to-b from-black/80 to-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Stock Ticker */}
        {!isScrolled && (
          <div className="hidden md:flex justify-end mb-4">
            <div className="bg-black bg-opacity-70 text-white rounded-l-full px-6 py-1 flex space-x-6 text-sm font-light backdrop-blur-sm">
              <span>TSXV: PTX</span>
              <span>Frankfurt: 9PX</span>
              <span>OTCQB: PANXF</span>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          {/* Logo */}
          <button onClick={() => handleNavClick('home')} className="flex-shrink-0 z-50">
             <svg width="250" height="60" viewBox="0 0 600 136" className={`transition-all duration-300 ${isScrolled ? 'h-10 w-auto filter invert-0' : 'h-14 w-auto filter invert brightness-0'}`}>
                <image x="6" y="7" width="591" height="124" href="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/07152334/ptx-metals.png" />
            </svg>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-md ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <button
                  onClick={() => item.page && handleNavClick(item.page)}
                  className={`flex items-center text-base font-medium transition-colors hover:text-[#e56417] py-2 ${
                    isScrolled ? 'text-gray-800' : 'text-white shadow-black drop-shadow-md'
                  }`}
                >
                  {item.name}
                  {item.submenu && <ChevronDown size={16} className="ml-1" />}
                </button>

                {/* Dropdown Menu */}
                {item.submenu && (
                  <div className="absolute left-0 mt-0 w-56 bg-white shadow-lg rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left">
                    <div className="py-2">
                      {item.submenu.map((subItem) => (
                        <button
                          key={subItem.name}
                          onClick={() => handleNavClick(subItem.page)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#e56417]"
                        >
                          {subItem.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="flex flex-col py-4 px-6 space-y-4">
             {/* Mobile Stock Ticker */}
            <div className="flex flex-col space-y-1 text-xs text-gray-500 pb-4 border-b border-gray-100">
                <span>TSXV: PTX</span>
                <span>Frankfurt: 9PX</span>
                <span>OTCQB: PANXF</span>
            </div>

            {navItems.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => {
                        if (item.submenu) {
                            toggleSubmenu(item.name);
                        } else if (item.page) {
                            handleNavClick(item.page);
                        }
                    }}
                    className="text-lg font-medium text-gray-800 hover:text-[#e56417] w-full text-left flex justify-between items-center"
                  >
                    {item.name}
                    {item.submenu && (
                      openSubmenu === item.name ? <ChevronUp size={20} /> : <ChevronDown size={20} />
                    )}
                  </button>
                </div>
                {item.submenu && openSubmenu === item.name && (
                  <div className="pl-4 mt-2 space-y-2 border-l-2 border-gray-100 ml-2">
                    {item.submenu.map((subItem) => (
                      <button
                        key={subItem.name}
                        onClick={() => handleNavClick(subItem.page)}
                        className="block w-full text-left text-gray-600 hover:text-[#e56417] py-1"
                      >
                        {subItem.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
    const { navigateTo } = useNavigation();
    return (
        <footer className="bg-[#3e3e3e] text-gray-300 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    <div>
                        <img 
                            src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/07152334/ptx-metals.png" 
                            alt="PTX Metals" 
                            className="h-12 w-auto mb-6 brightness-0 invert" 
                        />
                        <div className="flex space-x-4 mt-4">
                            <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-4 uppercase">Contact</h4>
                        <p className="mb-2 text-sm">The Exchange Tower</p>
                        <p className="mb-2 text-sm">130 King St W, Suite 3680</p>
                        <p className="mb-4 text-sm">Toronto, ON M5X 1B1</p>
                        <p className="text-sm">Greg Ferron, CEO</p>
                        <p className="text-sm hover:text-white"><a href="mailto:gferron@ptxmetals.com">gferron@ptxmetals.com</a></p>
                        <p className="text-sm">+1-416-270-5042</p>
                    </div>
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-4 uppercase">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><button onClick={() => navigateTo('home')} className="hover:text-[#e56417]">Home</button></li>
                            <li><button onClick={() => navigateTo('about-us')} className="hover:text-[#e56417]">About Us</button></li>
                            <li><button onClick={() => navigateTo('projects-w2')} className="hover:text-[#e56417]">Projects</button></li>
                            <li><button onClick={() => navigateTo('investors')} className="hover:text-[#e56417]">Investors</button></li>
                            <li><button onClick={() => navigateTo('contact')} className="hover:text-[#e56417]">Contact</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-4 uppercase">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-[#e56417]">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-[#e56417]">Terms of Use</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-600 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>&copy; 2025 PTX Metals Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};