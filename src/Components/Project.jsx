import { useState } from "react"
import React from 'react'

function Project() {
    const [btn, setbtn] = useState(false)
    const [click, setclick] = useState("")
  return (
    <>
    <div className="overflow-x-hidden ">
        <div className="w-screen h-25 bg-black  lg:flex lg:flex-row justify-between items-center px-10 hidden ">
            <div className="flex flex-row justify-center items-center">
                <img className="w-13 h-13" src="https://img.icons8.com/?size=100&id=V8u0ksqHt8vb&format=png&color=B2E500" alt="" />
                <h1 className="text-[#B2E500] text-2xl  font-bold pl-2">GlobalBank</h1>
            </div>

            <div className="text-white gap-10 flex flex-row font-medium ">
                <button>About</button>
                <button>Pricing</button>
                <button>Blog</button>
                <button>Contact</button>
                <button className="border-white border w-27 rounded-3xl p-4">Login</button>
            </div>
        </div>

        {/* mobile format */}
        <div className="bg-black flex flex-row justify-between items-center w-screen lg:hidden">
            <div className="flex flex-row justify-center items-center px-4 ">
                <img className="w-11 h-11" src="https://img.icons8.com/?size=100&id=V8u0ksqHt8vb&format=png&color=B2E500" alt="" />
                <h1 className="text-[#B2E500] text-2xl font-bold pl-2">GlobalBank</h1>  
            </div>
            <div>
                <img className="w-6 h-6 mr-6" onClick={()=>setbtn(!btn)} src="https://img.icons8.com/?size=100&id=wxd57HaGhXR9&format=png&color=b2e500" alt="" />                
            </div>
            
        </div>

        {/* popup */}
        {btn?
         <div  className={`w-screen fixed top-15 left-0 h-screen bg-black transform transition-transform duration-100 ease-in-out ${btn ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}` } >
            <div className="text-white w-screen flex flex-col justify-center items-center font-medium ">
                <button className="mt-15 h-13 w-screen bg-[rgb(27,27,27)]">About</button>
                <button className="mt-8 h-13 w-screen bg-[rgb(27,27,27)]">Pricing</button>
                <button className="mt-8 h-13 w-screen bg-[rgb(27,27,27)]">Blog</button>
                <button className="mt-8 h-13 w-screen bg-[rgb(27,27,27)]">Contact</button>
                <button className="border-white border mt-15 w-27 rounded-3xl p-4">Login</button>
            </div>
        </div>
        :""
        }

        {/* 1st page */}
         <div className="bg-black w-full h-130 justify-center items-center flex flex-col " >
            <div className="lg:w-full w-100 flex flex-col items-center justify-center">
              <h1 className="text-[#B2E500] text-md text-center">Savings Card</h1>
              <h1 className="text-white text-center text-5xl lg:text-8xl mt-8 lg:mt-0 font-semibold">Making credit history with our history</h1>
              <button className="w-29 text-center lg:mt-10 lg:mt-0 h-15 rounded-4xl mt-5 bg-[#B2E500]">Start now</button>
            </div>
         </div>

         {/* why us */}
         <div className="bg-black w-full lg:h-310 h-500 items-center flex flex-col " >
            <img src="https://html-globalbank-full.vercel.app/template-assets/images/headers/card-half.png" alt="" />
            <h1 className="text-[#B2E500] text-md mt-15">Why Us</h1>
            <h1 className="text-white text-6xl font-semibold mt-5">Protecting you</h1>
            <h1 className="text-white text-6xl font-semibold">and your money</h1>
            <h1 className="text-white font-light mt-10">Global Bank is a strategic branding agency focused on brand</h1>
            <h1 className="text-white font-light">creation, rebrands, and brand</h1>

            <div className="w-full mt-20 lg:gap-0 gap-8  flex lg:flex-row flex-col justify-around items-center">

               <div className="lg:w-120  lg:h-120 rounded-4xl overflow-hidden group">
                   <img className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110" src="https://html-globalbank-full.vercel.app/template-assets/images/cards/bg-image1.png" alt="" />
               </div>
               <div className="lg:w-120 lg:h-120 rounded-4xl overflow-hidden group">
                   <img className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110" src="https://html-globalbank-full.vercel.app/template-assets/images/cards/bg-image2.png" alt="" />
               </div>
               <div className="lg:w-120 lg:h-120 rounded-4xl overflow-hidden group">
                   <img className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110" src="https://html-globalbank-full.vercel.app/template-assets/images/cards/bg-image3.png" alt="" />
               </div>

            </div>
         </div>

            {/* core card */}
            <div className="bg-black w-full lg:h-400 items-center flex flex-col">
               <h1 className="text-[#B2E500] text-md mt-15">Core Card</h1>
               <h1 className="text-white text-6xl font-semibold mt-5">Features</h1>
               {/* div 1 */}
               <div className="lg:w-350 bg-[#1A1B22] lg:h-130 sm:w-sm md:w-md flex flex-col lg:flex-row justify-around rounded-4xl mt-25 border border-[#494644]">
                  <div className="flex flex-col justify-center items-center">
                    <h1 className="text-white lg:w-100 text-center text-6xl font-semibold mt-5">Making credit history</h1>
                    <h1 className="text-white lg:w-100 text-center font-light mt-10 w-100 mb-7">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of ng at its layout. The point of</h1>
                  </div>
                  <div className="flex justify-center items-center ">
                    <img src="https://html-globalbank-full.vercel.app/template-assets/images/features/dashboard.png" alt="" />
                  </div>
               </div>
                {/* div 2 */}
                  <div className="flex w-full lg:flex-row flex-col justify-around mt-10 items-center">
                    <div className="lg:w-165 lg:h-155 sm:w-sm md:w-md rounded-4xl border border-[#494644]">
                         <div className="flex flex-col justify-center items-center">
                          <div className="flex justify-center mt-20 items-center"><img className="" src="https://html-globalbank-full.vercel.app/template-assets/images/features/cards.png" alt="" /></div>
                            <h1 className="text-white lg:w-100 text-center text-6xl font-semibold mt-5">Making credit history</h1>  
                            <h1 className="text-white lg:w-100 text-center font-light mt-10 w-100 mb-7">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of ng at its layout. The point of</h1>            
                         </div>
                      
                    </div>
                    <div className="lg:w-165 lg:h-155 mt-6 lg:mt-0 sm:w-sm md:w-md rounded-4xl border border-[#494644]">
                         <div className="flex flex-col justify-center items-center">
                          <div className="flex justify-center mt-20 items-center"><img className="" src="https://html-globalbank-full.vercel.app/template-assets/images/features/cards.png" alt="" /></div>
                            <h1 className="text-white lg:w-100 text-center text-6xl font-semibold mt-5">Making credit history</h1>                       
                            <h1 className="text-white lg:w-100 text-center font-light mt-10 w-100 mb-7">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of ng at its layout. The point of</h1>
                            
                         </div>
                      
                    </div>

                  </div>
               </div>

               {/* secure access */}
               <div className="bg-black w-full lg:h-150 justify-between flex flex-col  lg:mt-0 lg:flex-row">
                <div className="ml-5">
                   <h1 className="text-[#B2E500] text-md  text-center  mt-10 lg:mt-0">Secure Access</h1>
                   <h1 className="text-white lg:w-100 text-center text-6xl font-semibold mt-5">Making credit history</h1>                
                   <h1 className="text-white lg:w-100 text-center font-light mt-10 w-100 mb-7">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of ng at its layout. The point of</h1>
                    
                   <h1 className="text-white font-semibold lg:ml-0 ml-2 mt-10">Real-time usager, credits and running balance</h1>
                   <h1 className="text-white font-semibold lg:ml-0 ml-2">Webhooks to power altering use cases for customers</h1> 
                   <h1 className="text-white font-semibold lg:ml-0 ml-2">Cost grouping functionality to organize invoices</h1> 
                </div>
                <div className="flex flex-row justify-center lg:mt-0 mt-10 ">
                  <img className="lg:w-110 lg:h-110 w-100 h-100 mr-10" src="https://html-globalbank-full.vercel.app/template-assets/images/features/card2.png" alt="" />
                </div>
               </div>
               
               {/* 24/7 security */}
               <div className="bg-black w-full  flex flex-col items-center lg:h-270 ">
                   <h1 className="text-[#B2E500] text-md mt-10 lg:mt-0 ">24/7 Security</h1>
                   <h1 className="text-white text-6xl font-semibold mt-5">Protecting you</h1>
                   <h1 className="text-white text-6xl font-semibold mt-5">and your money</h1>
                   <h1 className="text-white font-light mt-8">Global Bank is a strategic branding agency focused on brand</h1> 
                   <h1 className="text-white font-light">creation, rebrands, and brand</h1> 

                   <div className="">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-black min-h-screen">

      {[...Array(8)].map((_, i) => (
        <div key={i} className="bg-[#0b0b0b] rounded-2xl border border-zinc-800 p-6 text-white hover:border-zinc-600 transition">

          <img src="https://randomuser.me/api/portraits/women/1.jpg"
          className="w-10 h-10 rounded-full"/>

          <h3 className="mt-3 font-semibold">Leslie Alexander</h3>
          <p className="text-sm text-gray-400">@lesliealexander</p>

          <p className="mt-4 text-sm text-gray-300">
            Finances are very important to me. I regularly plan my expenses and save for the future.
          </p>

          <div className="flex justify-between mt-6 text-xs text-gray-500">
            <span>232 likes</span>
            <span>81 comments</span>
                         </div>
                        </div>
                        ))}

                     </div>

                   </div>
               </div>

            {/* More about our feature */}
            <div className="bg-black w-full lg:h-330 rounded-b-[100px] items-center flex flex-col">
                   <h1 className="text-[#B2E500] text-md mt-10 lg:mt-0 ">More About Our Features</h1>
                   <h1 className="text-white text-6xl w-100 lg:w-200 text-center font-semibold mt-5">Billing infrastucture that keeps up with your business</h1>
                   {/* 4 btns */}
                   <div className="w-200 flex flex-row gap-10 mt-10">
                      <button className="w-35 h-18 text-[#B2E500] focus:text-[#B2E500] focus:rounded-4xl focus:border focus:border-[#B2E500]" onClick={()=>setclick("https://html-globalbank-full.vercel.app/template-assets/images/features/dashboard3.png")} >Introduction</button>
                      <button className="w-35 h-18 text-white focus:text-[#B2E500] focus:rounded-4xl focus:border focus:border-[#B2E500]" onClick={()=>setclick("https://html-globalbank-full.vercel.app/template-assets/images/features/dashboard2.png")}>Aggregation</button>
                      <button className="w-40 h-18 text-white focus:text-[#B2E500] focus:rounded-4xl focus:border focus:border-[#B2E500]" onClick={()=>setclick("https://html-globalbank-full.vercel.app/template-assets/images/features/dashboard3.png")}>Pricing & Credits</button>
                      <button className="w-35 h-18 text-white focus:text-[#B2E500] focus:rounded-4xl focus:border focus:border-[#B2E500]" onClick={()=>setclick("https://html-globalbank-full.vercel.app/template-assets/images/features/dashboard2.png")}>Integrations</button>
                      <button className="w-44 h-18 text-white focus:text-[#B2E500] focus:rounded-4xl focus:border focus:border-[#B2E500]" onClick={()=>setclick("https://html-globalbank-full.vercel.app/template-assets/images/features/dashboard3.png")}>API & Webhooks</button>
                   </div>
                   <div>
                    <img className="mt-10 " src={click} alt="" />
                   </div>

                   <div className="lg:w-370 rounded-4xl mb-30 lg:mb-0 flex flex-col justify-center items-center mt-20 lg:h-100 bg-[#17181A]">
                     <h1 className="text-[#B2E500] text-md ">Learn to code</h1>
                     <h1 className="text-white text-4xl lg:text-6xl w-80 lg:w-180 text-center font-semibold mt-5">Want to build templates like this one?</h1>
                     <h1 className="text-white mt-8 font-light text-center w-100 p-2 lg:p-0">readable content of a page when looking at its layout. The point of</h1> 

                   </div>
            </div>

            {/* footer */}
            <div className="w-screen bg-[#F6F6F6] flex flex-col justify-center items-center lg:h-150">
               <div className="flex justify-around lg:h-70 w-full flex-col lg:flex-row items-center">

                  <div className="flex flex-col w-75 ">
                    
                    <div className="flex flex-row mt-10 lg:mt-0 items-center">
                      <img className="w-13 h-13" src="https://img.icons8.com/?size=100&id=V8u0ksqHt8vb&format=png&color=B2E500" alt="" />
                      <h1 className="text-black text-2xl font-bold ">GlobalBank</h1>
                    </div>
                      <h1 className="mt-7">Global Bank is a strategic branding agency focused on brand creation, rebrands, and brand</h1>
                  </div>
                
                  <div className="h-50 ">
                    <h1 className="font-medium text-lg mb-5">About</h1>
                    <h1 className="font-light text-lg mb-1">Contact</h1>
                    <h1 className="font-light text-lg mb-1">Blog</h1>
                    <h1 className="font-light text-lg mb-1">Our story</h1>
                    <h1 className="font-light text-lg mb-1">Careers</h1>
                  </div>

                  <div className="h-50 ">
                    <h1 className="font-medium text-lg mb-5">Company</h1>
                    <h1 className="font-light text-lg mb-1">Contact</h1>
                    <h1 className="font-light text-lg mb-1">Blog</h1>
                    <h1 className="font-light text-lg mb-1">Our story</h1>
                    <h1 className="font-light text-lg mb-1">Careers</h1>
                  </div>
                  
                  <div className="flex flex-col ">
                    <button className="rounded-4xl w-120 h-15 bg-[#FBFFFF] text-left pl-5 ">Follow us on Twitter for updates</button>
                    <button className="rounded-4xl w-120 h-15 bg-[#FBFFFF] text-left pl-5 mt-5">Follow us on Instagram for updates</button>
                    <button className="rounded-4xl w-120 h-15 bg-[#FBFFFF] text-left pl-5 mt-5">Follow us on TikTok for updates</button>

                  </div>
                
               </div>
               <div className="flex flex-row justify-between items-center mb-10 lg:h-20 w-screen mt-10">
                <h1 className="ml-5 ">© 2023 Global Bank</h1>
                <div className="flex lg:flex-row justify-center lg:w-90 items-center gap-5 mr-5 lg:mr-0  ">
                  <h1>Terms of use</h1>
                  <h1>Privacy Policy</h1>
                </div>
               </div>
            </div>

    </div>
    </>
  )
}

export default Project