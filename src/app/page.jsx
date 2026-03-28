"use client"
import Link from 'next/link'
import Image from 'next/image'
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FiFolder, FiGithub, FiExternalLink } from "react-icons/fi";
import { useState, useEffect, useCallback } from 'react';
import { FiTwitter, FiLinkedin, FiMail } from "react-icons/fi";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Loader from './components/Loader';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const handleLoaderDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    // Initialize AOS with super crazy animations
    AOS.init({
      duration: 1200,
      once: false,
      mirror: true,
      offset: 50,
      easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      delay: 100,
      anchorPlacement: 'top-bottom',
    });
  }, []);

  return (
    <>
      {loading && <Loader onComplete={handleLoaderDone} />}
    <main className="min-h-screen text-white px-4 py-8 md:px-16 md:py-16 lg:px-20 lg:py-20 flex flex-col bg-[#0a192f] overflow-x-hidden">
      
      <nav className="flex items-center justify-between mb-10 px-4 relative">
        {/* Logo */}
        <div 
          data-aos="fade-right"
          data-aos-duration="1500"
          data-aos-easing="ease-in-out-back"
          className="flex items-center logo-container"
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={90}
            height={90}
            className="object-contain logo hover:rotate-360 transition-all duration-1000"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link 
            href="#aboutme" 
            data-aos="fade-down"
            data-aos-delay="100"
            data-aos-duration="1000"
            className="hover:text-[#4ade80] transition-all duration-300 hover:scale-110"
          >
            About
          </Link>
          <Link 
            href="#experience" 
            data-aos="fade-down"
            data-aos-delay="200"
            data-aos-duration="1000"
            className="hover:text-[#4ade80] transition-all duration-300 hover:scale-110"
          >
            Experience
          </Link>
          <Link 
            href="#work" 
            data-aos="fade-down"
            data-aos-delay="300"
            data-aos-duration="1000"
            className="hover:text-[#4ade80] transition-all duration-300 hover:scale-110"
          >
            Work
          </Link>
          <Link 
            href="#contact" 
            data-aos="fade-down"
            data-aos-delay="400"
            data-aos-duration="1000"
            className="hover:text-[#4ade80] transition-all duration-300 hover:scale-110"
          >
            Contact
          </Link>
          <Link
            href="/resume"
            data-aos="fade-down"
            data-aos-delay="500"
            data-aos-duration="1000"
            className="btn-liquid border border-[#4ade80] text-[#4ade80] px-4 py-2 rounded hover:bg-[#4ade80]/10 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_#4ade80]"
          >
            Resume
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          data-aos="fade-left"
          data-aos-duration="1000"
          className="md:hidden text-3xl text-[#4ade80] hover:rotate-90 transition-transform duration-500"
        >
          ☰
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div 
            data-aos="fade-down"
            data-aos-duration="800"
            className="absolute top-20 right-4 bg-[#0a192f] border border-gray-700 rounded-lg p-6 flex flex-col gap-4 md:hidden shadow-2xl z-50"
          >
            <Link 
              href="#aboutme" 
              onClick={() => setMenuOpen(false)}
              data-aos="fade-right"
              data-aos-delay="100"
              className="hover:text-[#4ade80] transition-colors"
            >
              About
            </Link>
            <Link 
              href="#experience" 
              onClick={() => setMenuOpen(false)}
              data-aos="fade-right"
              data-aos-delay="200"
              className="hover:text-[#4ade80] transition-colors"
            >
              Experience
            </Link>
            <Link 
              href="#work" 
              onClick={() => setMenuOpen(false)}
              data-aos="fade-right"
              data-aos-delay="300"
              className="hover:text-[#4ade80] transition-colors"
            >
              Work
            </Link>
            <Link 
              href="#contact" 
              onClick={() => setMenuOpen(false)}
              data-aos="fade-right"
              data-aos-delay="400"
              className="hover:text-[#4ade80] transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/resume"
              onClick={() => setMenuOpen(false)}
              data-aos="fade-right"
              data-aos-delay="500"
              className="btn-liquid border border-[#4ade80] text-[#4ade80] px-4 py-2 rounded text-center hover:bg-[#4ade80]/10 transition-all"
            >
              Resume
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center py-16 md:py-0">
        <div className="w-full max-w-4xl text-center md:text-left px-2">
          <p 
            data-aos="fade-up"
            data-aos-duration="1500"
            data-aos-delay="200"
            data-aos-easing="ease-out-back"
            className="text-[#4ade80] text-sm mb-5"
          >
            Hi, my name is
          </p>

          <h1 
            data-aos="fade-up"
            data-aos-duration="1500"
            data-aos-delay="400"
            data-aos-easing="ease-out-back"
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 hover:scale-105 transition-transform duration-500"
          >
            Stephen Onucheyo
          </h1>

          <h2 
            data-aos="fade-up"
            data-aos-duration="1500"
            data-aos-delay="600"
            data-aos-easing="ease-out-back"
            className="typing text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-gray-400 mb-6 max-w-full"
          >
            I build things for the web.
          </h2>

          <p 
            data-aos="fade-up"
            data-aos-duration="1500"
            data-aos-delay="800"
            data-aos-easing="ease-out-back"
            className="text-gray-400 max-w-xl mb-12 mx-auto md:mx-0"
          >
            I'm a software engineer specializing in building exceptional digital experiences.
          </p>

          <div data-aos="zoom-in" data-aos-duration="1500" data-aos-delay="1000">
            <Link 
              href="/contact" 
              className="btn-liquid inline-block border border-[#4ade80] text-[#4ade80] px-8 py-4 rounded hover:bg-[#4ade80]/10 transition-all duration-500 text-lg hover:scale-110 hover:shadow-[0_0_30px_#4ade80]"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Social Icons Left — hidden on mobile */}
      <div className="hidden md:flex fixed left-8 bottom-40 flex-col gap-6 text-xl text-gray-400">
        <a 
          href="https://github.com/yourusername"
          target="_blank"
          data-aos="fade-right"
          data-aos-duration="1000"
          data-aos-delay="200"
          data-aos-anchor-placement="top-center"
          className="hover:text-[#4ade80] transition-all duration-300 hover:-translate-y-1 hover:scale-125 hover:rotate-12"
        >
          <FaGithub />
        </a>
        <a 
          href="https://twitter.com/yourusername"
          target="_blank"
          data-aos="fade-right"
          data-aos-duration="1000"
          data-aos-delay="400"
          data-aos-anchor-placement="top-center"
          className="hover:text-[#4ade80] transition-all duration-300 hover:-translate-y-1 hover:scale-125 hover:rotate-12"
        >
          <FaTwitter />
        </a>
        <a 
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          data-aos="fade-right"
          data-aos-duration="1000"
          data-aos-delay="600"
          data-aos-anchor-placement="top-center"
          className="hover:text-[#4ade80] transition-all duration-300 hover:-translate-y-1 hover:scale-125 hover:rotate-12"
        >
          <FaLinkedin />
        </a>
        <a 
          href="mailto:youremail@gmail.com"
          data-aos="fade-right"
          data-aos-duration="1000"
          data-aos-delay="800"
          data-aos-anchor-placement="top-center"
          className="hover:text-[#4ade80] transition-all duration-300 hover:-translate-y-1 hover:scale-125 hover:rotate-12"
        >
          <FaEnvelope />
        </a>
      </div>

      <div className="w-full max-w-6xl mx-auto mt-16 md:mt-28 lg:mt-40 px-4 sm:px-6">
        <section id="aboutme" className="mb-24 md:mb-32">
          {/* Title */}
          <div className="flex items-center gap-4 mb-10">
            <h2 
              data-aos="flip-right"
              data-aos-duration="1500"
              className="text-xl md:text-2xl font-bold text-white"
            >
              <span className="text-[#4ade80] mr-2">01.</span> About Me
            </h2>
            <div 
              data-aos="fade-left"
              data-aos-duration="1500"
              data-aos-delay="300"
              className="h-px bg-gray-700 flex-1 max-w-md"
            ></div>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Left Text */}
            <div 
              data-aos="fade-right"
              data-aos-duration="1500"
              data-aos-delay="200"
              className="text-gray-400 text-sm md:text-base leading-relaxed"
            >
              <p className="mb-6">
                Innovative and highly skilled Web3 Frontend Engineer with 4+ years of experience in building responsive and scalable web and mobile applications. Adept at integrating blockchain technologies into frontend applications using React.js, Next.js, React Native, and Web3 libraries. Passionate about delivering seamless user experiences and decentralized applications (dApps).

                Proficient in smart contract interactions, decentralized storage, and NFT marketplace development.
              </p>

              <p className="mb-6">
                Here are a few technologies I've been working with recently:
              </p>

              {/* Skills */}
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                {['JavaScript', 'React.js', 'Next.js', 'Tailwind CSS'].map((skill, index) => (
                  <span 
                    key={skill}
                    data-aos="fade-up"
                    data-aos-delay={300 + (index * 100)}
                    data-aos-duration="800"
                    className="flex items-center gap-2 group"
                  >
                    <span className="text-[#4ade80] group-hover:rotate-90 transition-transform duration-300">▹</span>
                    <span className="group-hover:text-[#4ade80] group-hover:scale-110 transition-all duration-300">{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div 
              data-aos="fade-left"
              data-aos-duration="2000"
              data-aos-delay="400"
              data-aos-easing="ease-in-out-back"
              className="flex justify-center md:justify-end scan-card w-full max-w-xs sm:max-w-sm mx-auto md:mx-0"
            >
              <div className="relative group w-60 sm:w-72 md:w-64 lg:w-72">
                {/* Green frame */}
                <div className="absolute inset-0 border-2 border-[#4ade80] translate-x-4 translate-y-4 rounded-lg group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
                <img
                  src="/robot.jpg"
                  alt="profile"
                  className="relative rounded-lg hover:grayscale-0 transition-all duration-700 w-full group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_0_40px_#4ade80]"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 mt-16 md:mt-24">
        <section>
          {/* Title */}
          <div className="flex items-center gap-4 mb-10">
            <h2 
              data-aos="flip-left"
              data-aos-duration="1500"
              className="text-xl md:text-2xl font-bold text-white whitespace-nowrap"
            >
              <span className="text-[#4ade80] mr-2">02.</span> Where I've Worked
            </h2>
            <div 
              data-aos="fade-left"
              data-aos-duration="1500"
              data-aos-delay="300"
              className="h-px bg-gray-700 flex-1 max-w-md"
            ></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-8 md:gap-12">
            {/* Company Tabs */}
            <div 
              data-aos="fade-right"
              data-aos-duration="1500"
              className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-gray-700"
            >
              {['Iillunin8', 'Zeedlabs', 'Porchplus' ,'Flair-Tech'].map((company, index) => (
                <button 
                  key={company}
                  data-aos="fade-right"
                  data-aos-delay={200 + (index * 100)}
                  className={`btn-liquid px-4 py-2 transition-all duration-300 hover:scale-105 ${
                    index === 0 
                      ? 'text-[#4ade80] border-b-2 md:border-b-0 md:border-l-2 border-[#4ade80] bg-[#4ade80]/5' 
                      : 'text-gray-400 hover:text-white'
                  } text-left whitespace-nowrap`}
                >
                  {company}
                </button>
              ))}
            </div>

            {/* Experience Content */}
            <div 
              data-aos="fade-left"
              data-aos-duration="1500"
              data-aos-delay="500"
            >
              <h3 className="text-lg md:text-xl font-semibold text-white mb-1">
                Software Engineer <span className="text-[#4ade80]">@ Flair Tech</span>
              </h3>
              <p className="text-gray-500 text-sm mb-6">2024 — Present</p>
              <ul className="space-y-4 text-gray-400 text-sm md:text-base">
                {[
                  'Led frontend development for a platform serving 10K+ monthly users.',
                  'Collaborated with UX designers and developers to build consistent user experiences.',
                  'Improved conversion rate by 25% and reduced page load time by 35%.'
                ].map((item, index) => (
                  <li 
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={600 + (index * 200)}
                    data-aos-duration="1000"
                    className="flex gap-2 group"
                  >
                    <span className="text-[#4ade80] mt-1 group-hover:rotate-180 transition-transform duration-500">▹</span>
                    <span className="group-hover:text-white group-hover:translate-x-2 transition-all duration-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <section id="work" className="w-full max-w-6xl mx-auto px-4 sm:px-6 mt-20 md:mt-32">
        {/* Title */}
        <div className="flex items-center gap-4 mb-16">
          <h2 
            data-aos="zoom-in-right"
            data-aos-duration="1500"
            className="text-xl md:text-2xl font-bold text-white whitespace-nowrap"
          >
            <span className="text-[#4ade80] mr-2">03.</span> Some Things I've Built
          </h2>
          <div 
            data-aos="fade-left"
            data-aos-duration="1500"
            data-aos-delay="300"
            className="h-px bg-gray-700 flex-1 max-w-md"
          ></div>
        </div>

        {/* PROJECT 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16 md:mb-20">
          <div 
            data-aos="flip-left"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out-back"
          >
            <a href="https://yourprojectlink.com" target="_blank" className="block group">
              <div className="bg-[#64ffda] h-[220px] rounded-lg overflow-hidden">
                <img
                  src="/project1.png"
                  alt="project"
                  className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-3 transition-all duration-700"
                />
              </div>
            </a>
          </div>

          <div 
            data-aos="fade-left"
            data-aos-duration="1500"
            data-aos-delay="400"
          >
            <p className="text-[#4ade80] text-sm mb-2">Featured Project</p>
            <h3 className="text-xl font-semibold text-white mb-4 hover:text-[#4ade80] hover:scale-105 transition-all duration-300">
              SuperAwoof
            </h3>
            <div className="bg-[#112240] p-6 rounded-lg text-gray-400 text-sm mb-4 hover:shadow-[0_0_30px_#4ade80] transition-shadow duration-500">
              Developed a delivery platform enabling businesses to integrate APIs for seamless logistics operations.
            </div>
            <p className="text-xs text-gray-500 font-bold">
              VS Code sublime Atom ITerm2 Hyper
            </p>
          </div>
        </div>

        {/* PROJECT 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16 md:mb-20">
          <div 
            data-aos="flip-right"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out-back"
          >
            <a href="https://yourprojectlink.com" target="_blank" className="block group">
              <div className="bg-[#64ffda] h-[220px] rounded-lg overflow-hidden">
                <img
                  src="/project2.png"
                  alt="project"
                  className="w-full h-full object-cover group-hover:scale-125 group-hover:-rotate-3 transition-all duration-700"
                />
              </div>
            </a>
          </div>

          <div 
            data-aos="fade-right"
            data-aos-duration="1500"
            data-aos-delay="400"
          >
            <p className="text-[#4ade80] text-sm mb-2">Featured Project</p>
            <h3 className="text-xl font-semibold text-white mb-4 hover:text-[#4ade80] hover:scale-105 transition-all duration-300">
              TopupBox — Fintech Platform
            </h3>
            <div className="bg-[#112240] p-6 rounded-lg text-gray-400 text-sm mb-4 hover:shadow-[0_0_30px_#4ade80] transition-shadow duration-500">
              Integrated financial services and digital payments allowing seamless transactions across multiple services.
            </div>
            <p className="text-xs text-gray-500 font-bold">
              React Node.js Express Spotify API Styled Components
            </p>
          </div>
        </div>

        {/* PROJECT 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16 md:mb-20">
          <div 
            data-aos="zoom-in-up"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out-back"
          >
            <a href="https://yourprojectlink.com" target="_blank" className="block group">
              <div className="bg-[#64ffda] h-[220px] rounded-lg overflow-hidden">
                <img
                  src="/project3.png"
                  alt="project"
                  className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-6 transition-all duration-700"
                />
              </div>
            </a>
          </div>

          <div 
            data-aos="fade-left"
            data-aos-duration="1500"
            data-aos-delay="400"
          >
            <p className="text-[#4ade80] text-sm mb-2">Featured Project</p>
            <h3 className="text-xl font-semibold text-white mb-4 hover:text-[#4ade80] hover:scale-105 transition-all duration-300">
              MaisonCo — Real Estate Platform
            </h3>
            <div className="bg-[#112240] p-6 rounded-lg text-gray-400 text-sm mb-4 hover:shadow-[0_0_30px_#4ade80] transition-shadow duration-500">
              Built inventory management and listing workflows for modern real estate platforms.
            </div>
            <p className="text-xs text-gray-500 font-bold">
              React Node.js Express Spotify API Styled Heroku
            </p>
          </div>
        </div>
      </section>

      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 mt-20 md:mt-32 text-center">
        {/* Title */}
        <h2 
          data-aos="zoom-in"
          data-aos-duration="1500"
          className="text-2xl font-bold text-white mb-2"
        >
          Other Noteworthy Projects
        </h2>
        <p 
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
          className="text-[#4ade80] text-sm mb-16 cursor-pointer hover:underline hover:scale-110 transition-all duration-300"
        >
          view the archive
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item, index) => (
            <a 
              href="#" 
              target="_blank" 
              key={index}
              data-aos="flip-up"
              data-aos-delay={index * 150}
              data-aos-duration="1200"
              className="group"
            >
              <div className="bg-[#112240] p-7 rounded-lg text-left h-full transition-all duration-500 hover:-translate-y-4 hover:bg-[#1b2f4a] hover:shadow-[0_0_40px_rgba(100,255,218,0.3)]">
                {/* Top Icons */}
                <div className="flex justify-between items-center mb-6">
                  <div className="folder-liquid">
                    <FiFolder className="text-[#64ffda] text-4xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:drop-shadow-[0_0_15px_#64ffda] relative z-10" />
                  </div>
                  <div className="flex gap-4 text-gray-400 text-lg">
                    <FiGithub className="hover:text-[#64ffda] transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer" />
                    <FiExternalLink className="hover:text-[#64ffda] transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-[#64ffda] group-hover:scale-105 transition-all duration-300">
                  {index === 0 && "Integrating Algolia Search"}
                  {index === 1 && "Time to Have More Fun"}
                  {index === 2 && "Google Keep Clone"}
                  {index === 3 && "Intervention"}
                  {index === 4 && "Spotify Profile V2"}
                  {index === 5 && "Weather App"}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-6 group-hover:text-gray-300 transition-colors duration-300">
                  {index === 0 && "Building a custom integration of Algolia Search with WordPress multisite and Gatsby."}
                  {index === 1 && "A single page web app for helping me choose where to travel, built with Next.js, Firebase, and Tailwind CSS."}
                  {index === 2 && "A simple Google Keep clone built with React and Firebase for learning purposes."}
                  {index === 3 && "A React application for processing and visualizing data related to community interventions."}
                  {index === 4 && "A web app for visualizing personalized Spotify data built with React, Express, and the Spotify API."}
                  {index === 5 && "A simple weather app built with vanilla JavaScript that fetches data from the OpenWeather API."}
                </p>

                {/* Tech */}
                <p className="text-xs text-gray-500">
                  {index === 0 && "Algolia · WordPress · React"}
                  {index === 1 && "Next.js · Firebase · Tailwind"}
                  {index === 2 && "React · Firebase · CSS"}
                  {index === 3 && "React · D3.js · Node.js"}
                  {index === 4 && "React · Express · Spotify API"}
                  {index === 5 && "JavaScript · OpenWeather API · CSS"}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Button */}
        <div 
          data-aos="zoom-in-up"
          data-aos-duration="1500"
          data-aos-delay="800"
          className="mt-16"
        >
          <a href="">
            <button className="btn-liquid border border-[#64ffda] text-[#64ffda] px-6 py-3 rounded hover:bg-[#64ffda]/10 transition-all duration-500 hover:scale-110 hover:shadow-[0_0_30px_#64ffda]">
              Show More
            </button>
          </a>
        </div>
      </section>

      <section id="contact" className="w-full min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-xl">
          {/* Top Small Text */}
          <p 
            data-aos="fade-down"
            data-aos-duration="1000"
            className="text-[#2bc0c9] text-sm tracking-wide mb-4"
          >
            Go - Work - Test
          </p>

          {/* Title */}
          <h1 
            data-aos="zoom-in"
            data-aos-duration="1500"
            className="text-white text-4xl md:text-5xl font-semibold mb-6"
          >
            Get In Touch
          </h1>

          {/* Description */}
          <p 
            data-aos="fade-up"
            data-aos-duration="1500"
            data-aos-delay="300"
            className="text-gray-400 text-sm md:text-base leading-relaxed mb-8"
          >
            Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          {/* Button */}
          <div data-aos="flip-up" data-aos-duration="1500" data-aos-delay="600">
            <a href="">
              <button className="btn-liquid border border-[#2bc0c9] text-[#2bc0c9] px-6 py-3 rounded hover:bg-[#2bc0c9]/10 transition-all duration-500 hover:scale-110 hover:shadow-[0_0_30px_#2bc0c9]">
                Say Hello
              </button>
            </a>
          </div>
        </div>
      </section>

      <footer className="mt-32 pb-10 text-center">
        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-gray-400 text-xl mb-6">
          {[FiGithub, FiTwitter, FiLinkedin, FiMail].map((Icon, index) => (
            <a
              key={index}
              href="#"
              target="_blank"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              data-aos-duration="1000"
              className="group transition-all duration-300"
            >
              <Icon className="transition-all duration-500 group-hover:text-[#64ffda] group-hover:-translate-y-2 group-hover:scale-125 group-hover:rotate-12 group-hover:drop-shadow-[0_0_15px_#64ffda]" />
            </a>
          ))}
        </div>

        {/* Footer Text */}
        <p 
          data-aos="fade-up"
          data-aos-duration="1500"
          data-aos-delay="500"
          className="text-gray-500 text-sm hover:text-[#64ffda] transition-all duration-500 hover:scale-110"
        >
          Designed & Built with ❤️ by <span className="text-[#64ffda] hover:underline">Stephen Onucheyo</span>
        </p>
      </footer>
    </main>
    </>
  )
}