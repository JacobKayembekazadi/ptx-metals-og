import React from 'react';
import { Download, ArrowRight, Facebook, Linkedin, Twitter } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <div className="relative h-screen w-full">
            <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/10/08175718/Photo-2025-03-28-9-14-08-AM-scaled.jpg")' }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            </div>
            <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 drop-shadow-lg">
                        Creating Value from High-Quality Gold and Copper-Nickel-PGE Assets
                    </h1>
                    <p className="text-xl text-white mb-8 drop-shadow-md">
                        Located in World-Acclaimed Mining Camps of Northern Ontario
                    </p>
                    <button className="bg-[#e56417] text-white px-8 py-3 rounded-none uppercase font-semibold hover:bg-[#c9530f] transition-colors">
                        View Projects
                    </button>
                </div>
            </div>
        </div>
    );
};

const QuickLinks: React.FC = () => {
    return (
        <div className="bg-[#b49160] py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                    <button className="bg-[#3e3e3e] text-white px-8 py-4 uppercase font-bold text-sm tracking-wider hover:bg-black transition-colors w-full md:w-auto text-center">
                        Corporate Presentation
                    </button>
                    
                    <div className="flex space-x-8">
                         <a href="#" className="bg-white p-3 rounded-full hover:bg-gray-100"><Twitter size={24} className="text-[#3e3e3e]" /></a>
                         <a href="#" className="bg-white p-3 rounded-full hover:bg-gray-100"><Facebook size={24} className="text-[#3e3e3e]" /></a>
                         <a href="#" className="bg-white p-3 rounded-full hover:bg-gray-100"><Linkedin size={24} className="text-[#3e3e3e]" /></a>
                    </div>

                    <button className="bg-[#3e3e3e] text-white px-8 py-4 uppercase font-bold text-sm tracking-wider hover:bg-black transition-colors w-full md:w-auto text-center">
                        Subscribe for Updates
                    </button>
                </div>
            </div>
        </div>
    );
};

const NewsSection: React.FC = () => {
    const news = [
        { date: 'Dec 01, 2025', title: 'PTX METALS LAUNCHES 5,000M DRILL PROGRAM AT W2 COPPER-NICKEL-PGE-GOLD PROJECT' },
        { date: 'Nov 24, 2025', title: 'Green Canada Corporation Announces Proposed Going Public Transaction' },
        { date: 'Nov 07, 2025', title: 'PTX Metals Inc. Reports Compilation of Geophysical Data and Ongoing Activities at its W2 Cu-Ni-PGEs Project' }
    ];

    return (
        <div className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-[#3e3e3e] uppercase mb-12 text-center border-b-2 border-[#e56417] inline-block pb-2">Latest News</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {news.map((item, index) => (
                        <div key={index} className="group cursor-pointer">
                            <p className="text-[#3e3e3e] text-sm mb-2">{item.date}</p>
                            <h3 className="text-lg font-semibold text-[#b49160] group-hover:text-[#e56417] transition-colors leading-snug mb-4">
                                {item.title}
                            </h3>
                            <span className="text-sm underline text-gray-500 group-hover:text-[#e56417]">Read More</span>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <button className="border border-[#3e3e3e] text-[#3e3e3e] px-6 py-2 uppercase text-sm hover:bg-[#3e3e3e] hover:text-white transition-colors">
                        See All News
                    </button>
                </div>
            </div>
        </div>
    );
};

const Intro: React.FC = () => {
    return (
        <div className="relative py-24 bg-gray-100">
            <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/05/07152333/home-main-bg-3.jpg")', opacity: 0.15 }}
            ></div>
            <div className="relative container mx-auto px-4 text-center max-w-4xl">
                <h2 className="text-3xl font-bold text-[#3e3e3e] uppercase mb-8">PTX Metals</h2>
                <p className="text-lg text-[#3e3e3e] mb-6 font-medium">
                    PTX Metals (TSXV: PTX) (OTCQB: PANXF, Frankfurt: 9PX) is a mineral exploration company focused on high-quality critical minerals projects, including two flagship projects situated in northern Ontario, renowned as a world-class mining jurisdiction.
                </p>
                <p className="text-lg text-[#3e3e3e] font-medium">
                    Our corporate objective is to advance the exploration programs towards proving the potential of each asset, which includes the W2 Cu-Ni-PGE and Gold Project and South Timmins Gold Joint Venture Project.
                </p>
            </div>
        </div>
    );
};

const ProjectsSection: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Project 1 */}
            <div className="relative h-[500px] group overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/05/07152333/project2-bg.jpg")' }}
                ></div>
                <div className="absolute inset-0 bg-[#b49160] bg-opacity-90 transition-opacity duration-300 group-hover:bg-opacity-80 flex flex-col justify-center items-center p-8 text-center">
                    <h3 className="text-2xl font-bold text-white mb-6 uppercase">South Timmins Mining JV:<br/>Gold in the Abitibi</h3>
                    <button className="bg-white text-[#b49160] px-6 py-2 uppercase font-bold text-sm hover:bg-black hover:text-white transition-colors">
                        View Project
                    </button>
                </div>
            </div>

            {/* Project 2 */}
            <div className="relative h-[500px] group overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/05/07152333/project1-bg.jpg")' }}
                ></div>
                <div className="absolute inset-0 bg-[#e56417] bg-opacity-90 transition-opacity duration-300 group-hover:bg-opacity-80 flex flex-col justify-center items-center p-8 text-center">
                    <h3 className="text-2xl font-bold text-white mb-6 uppercase">W2 Copper-Nickel-PGE Project:<br/>50 km from the Ring of Fire</h3>
                    <button className="bg-white text-[#e56417] px-6 py-2 uppercase font-bold text-sm hover:bg-black hover:text-white transition-colors">
                        View Project
                    </button>
                </div>
            </div>
        </div>
    );
};

const StatsSection: React.FC = () => {
    return (
        <div className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Fact Sheet */}
                    <div className="bg-gray-100 p-8 flex flex-col justify-center items-center text-center">
                        <img src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/07152334/ptx-metals.png" alt="Logo" className="h-8 mb-4" />
                        <h4 className="text-[#3e3e3e] font-bold text-lg mb-4">Fact Sheet</h4>
                        <button className="text-[#e56417] font-bold uppercase text-sm flex items-center hover:underline">
                            Download <Download size={16} className="ml-2" />
                        </button>
                    </div>

                    {/* Stock Info */}
                    <div className="relative bg-gray-800 text-white p-8 overflow-hidden">
                        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/05/07152333/project1-bg.jpg")'}}></div>
                        <div className="relative z-10">
                            <h4 className="font-bold text-lg mb-6 border-b border-gray-600 pb-2">Stock Information</h4>
                            <div className="space-y-3">
                                <div className="flex justify-between"><span>TSXV</span><span className="font-bold">PTX</span></div>
                                <div className="flex justify-between"><span>Frankfurt</span><span className="font-bold">9PX</span></div>
                                <div className="flex justify-between"><span>OTCQB</span><span className="font-bold">PANXF</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Share Structure */}
                    <div className="p-8 border border-gray-200">
                         <h4 className="font-light text-lg mb-6 uppercase text-[#3e3e3e]">Share Structure</h4>
                         <div className="space-y-3 text-sm text-gray-600">
                                <div className="flex justify-between"><span>Issued</span><span className="font-bold">118,772,996</span></div>
                                <div className="flex justify-between"><span>Options</span><span className="font-bold">9,412,500</span></div>
                                <div className="flex justify-between"><span>Warrants</span><span className="font-bold">17,316,483</span></div>
                                <div className="flex justify-between border-t pt-2 mt-2"><span>Fully Diluted</span><span className="font-bold">145,501,979</span></div>
                            </div>
                            <p className="text-xs text-gray-400 mt-4 text-right">as at April 30, 2025</p>
                    </div>

                    {/* Links */}
                    <div className="relative bg-[#b49160] text-white p-8 overflow-hidden">
                         <div className="relative z-10">
                            <h4 className="font-bold text-lg mb-6 border-b border-white/30 pb-2">Our Company</h4>
                            <ul className="space-y-3">
                                <li><a href="#" className="hover:underline flex items-center justify-between">About Us <ArrowRight size={16}/></a></li>
                                <li><a href="#" className="hover:underline flex items-center justify-between">Our Team <ArrowRight size={16}/></a></li>
                                <li><a href="#" className="hover:underline flex items-center justify-between">News <ArrowRight size={16}/></a></li>
                                <li><a href="#" className="hover:underline flex items-center justify-between">Financials <ArrowRight size={16}/></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const GreenCanadaSection: React.FC = () => {
    return (
        <div className="bg-gray-100 py-20">
            <div className="container mx-auto px-4 text-center max-w-4xl">
                <img 
                    src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2023/11/16170015/Green-Canada-Logo-v3-1-300x199.png" 
                    alt="Green Canada Co." 
                    className="mx-auto mb-8 w-48"
                />
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                    Green Canada Co. is a subsidiary created by PTX Metals to provide exposure to clean energy and the clean energy transition. With a primary focus on uranium, Green Canada’s initial exploration project portfolio covers key ground in Canadian provinces including Thelon Basin (Nunavut), Athabasca Basin (Saskatchewan), and Matoush (Quebec).
                </p>
                <button className="bg-[#3e3e3e] text-white px-8 py-3 uppercase font-bold text-sm hover:bg-[#e56417] transition-colors">
                    Green Canada Corporate Presentation
                </button>
            </div>
        </div>
    );
};

const Subscribe: React.FC = () => {
    return (
        <div className="bg-[#e56417] py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center justify-between">
                    <div className="mb-6 lg:mb-0 lg:w-1/3">
                        <h2 className="text-2xl text-white font-light">Subscribe <span className="font-bold">for Updates</span></h2>
                    </div>
                    <form className="flex flex-col md:flex-row gap-4 w-full lg:w-2/3">
                        <input type="text" placeholder="First Name" className="bg-white/20 border-b border-white text-white placeholder-white/70 px-4 py-2 focus:outline-none w-full" />
                        <input type="text" placeholder="Last Name" className="bg-white/20 border-b border-white text-white placeholder-white/70 px-4 py-2 focus:outline-none w-full" />
                        <input type="email" placeholder="Email" className="bg-white/20 border-b border-white text-white placeholder-white/70 px-4 py-2 focus:outline-none w-full" />
                        <button className="bg-black text-white px-8 py-2 uppercase font-bold hover:bg-gray-800 transition-colors whitespace-nowrap">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <QuickLinks />
      <NewsSection />
      <Intro />
      <ProjectsSection />
      <StatsSection />
      <GreenCanadaSection />
      <Subscribe />
    </>
  );
};
