'use client'
import Image from "next/image";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Logo from '../../public/Logo/Logo.png'
import HeroSection from "./(Sections)/HeroSection/page";

// Send videos to Farhan SMIT________________________________________

export default function Home() {

return (
  <div>
    <h1>
      Home page
    </h1>
  </div>
)

}






















  // const container = useRef(null);

  // useGSAP(() => {
  //   const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  //   // 1. Fade in the background/container
  //   tl.from(".hero-bg", { opacity: 0, duration: 1 })
  //     // 2. Staggered text reveal
  //     .from(".animate-text", {
  //       y: 50,
  //       opacity: 0,
  //       stagger: 0.2,
  //       duration: 0.8
  //     }, "-=0.5")
  //     // 3. Phone slide up
  //     .from(".phone-mockup", {
  //       y: 100,
  //       opacity: 0,
  //       duration: 1
  //     }, "-=0.8")
  //     // 4. Floating UI elements (The "Seamless" and "Discover" tags)
  //     .from(".floating-tag", {
  //       scale: 0,
  //       opacity: 0,
  //       stagger: 0.3
  //     }, "-=0.5");

  //   // Continuous floating animation for the tags
  //   gsap.to(".floating-tag", {
  //     y: 15,
  //     repeat: -1,
  //     yoyo: true,
  //     duration: 2,
  //     ease: "sine.inOut"
  //   });
  // }, { scope: container });

  // return (
  //   <section ref={container} className="hero-bg relative min-h-screen bg-[#FF5A44] flex items-center px-10 overflow-hidden">
  //     <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

  //       {/* Left Content */}
  //       <div className="text-white z-10">
  //         <div className="animate-text mb-6 flex items-center gap-2">
  //           <div className="w-8 h-8 bg-white/20 rounded" /> {/* Placeholder Logo */}
  //           <span className="font-bold text-2xl">Mybindle</span>
  //         </div>
  //         <h1 className="animate-text text-6xl font-bold leading-tight mb-6">
  //           Stay Connected<br />Stay Social<br />Stay You!
  //         </h1>
  //         <p className="animate-text text-lg opacity-90 mb-8 max-w-md">
  //           A place where friendships grow, communities thrive, and moments turn into unforgettable experiences. Whether you're looking to reconnect with old friends, build new relationships, or share what matters most to you – MyBindle is your home on the internet.          </p>
  //         <button className="animate-text bg-white text-[#FF5A44] px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all">
  //           Get Started
  //         </button>
  //       </div>

  //       {/* Right Content (Phone Mockup) */}
  //       <div className="relative flex justify-center items-center">
  //         {/* Floating Tag 1 */}
  //         <div className="floating-tag absolute top-20 left-0 bg-white p-3 rounded-xl shadow-xl z-20 flex items-center gap-2 text-sm font-medium">
  //           🔥 Seamless Connections
  //         </div>

  //         <div className="phone-mockup relative w-[300px] h-[600px] bg-black rounded-[3rem] border-8 border-gray-800 overflow-hidden shadow-2xl">
  //           <img src="/app-screenshot.png" alt="App UI" className="w-full h-full object-cover" />
  //         </div>

  //         {/* Floating Tag 2 */}
  //         <div className="floating-tag absolute bottom-20 right-0 bg-white p-3 rounded-xl shadow-xl z-20 flex items-center gap-2 text-sm font-medium">
  //           🌎 Discover & Explore
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );