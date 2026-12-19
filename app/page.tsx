import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden w-full bg-gray-300 flex flex-col lg:flex-row">
      <div className="flex-1 min-w-0 flex flex-col">
   <div className="navbar min-h-[80px] w-full px-4 sm:px-8 pt-4 flex flex-wrap items-center justify-between gap-3">
    
    <div className="logo flex items-center justify-center gap-2 lg:ml-0 shrink-0 cursor-pointer hover:opacity-90 active:scale-95 transition"> 
<img className="h-[70px]" src="logobg.png" alt="MAKERS" /> <p className="text-rose-400 select-none font-extrabold text-3xl "> MAKERS </p>
    </div>
     <div className="3 h-[40px]  items-center  ml-6 lg:ml-auto mt-[25px]">
      <button type="button" className=" whitespace-nowrap font-extrabold text-black hover:text-rose-400 transition hover:underline underline-offset-4 active:scale-95 cursor-pointer ">
ABOUT 
</button>
     </div>
    <div className="2 h-[40px]  item-center  ml-6 lg:ml-10 mt-[25px]">
       <button type="button" className=" whitespace-nowrap font-extrabold text-black hover:text-rose-400 transition hover:underline underline-offset-4 active:scale-95 cursor-pointer ">
CONTACT
</button>
    </div>
<div className="1 h-[40px] items-center  ml-6 lg:ml-10 mt-[25px]">
  <button type="button" className=" whitespace-nowrap font-extrabold text-black hover:text-rose-400 transition hover:underline underline-offset-4 active:scale-95 cursor-pointer ">
WORK
</button>
</div>
   </div>
   <div className=" flex-1 w-full flex flex-col justify-between pb-8">
<div className="pic  relative w-full max-w-[700px] min-h-[360px] sm:min-h-[500px] pb-6 mx-auto px-4 mt-4 lg:mt-6 items-end flex justify-center"> 
  <div className="absolute right-[35px] top-[35px] w-[260px] h-[260px] rounded-full bg-rose-400 z-0"/>

  <div className="absolute left-[180px] top-[95px] w-[90px] h-[45px] rounded-t-full bg-rose-400 z-0"/>
  
  <div className="absolute right-[20px] top-[20px] w-[35px] h-[35px] rounded-full bg-rose-400 z-0"   />

  <div className="absolute left-[70px] bottom-[45px] w-[230px] h-[230px] rounded-full border-2 border-rose-400 border-t-transparent border-r-transparent z-0" /> <img className=" relative z-10 w-full max-w-[270px] sm:max-w-[360px] h-auto object-contain" src="bg r.png" alt="" /> </div>
<div className="name  w-full px-6 sm:px-8 py-6 mt-[20px]"> <p className=" font-extrabold text-black ml-[25px]">ABDUL REHMAN</p>  <p className=" font-extrabold text-3xl text-rose-400 ml-[25px]">WEB <br /> DEVELOPER</p> </div>
   </div>
   </div>
      <div className="sideintro relative border rounded-l-2xl min-h-[520px] lg:min-h-screen bg-rose-400 flex flex-col justify-start w-full lg:w-[400px] xl:w-[450px] shrink-0">

<div className="Topbutton absolute top-4 right-2  h-[100px] w-[200px] flex justify-end ">
  <button type="button" className="  h-[50px] w-[150px] border-2 rounded-bl-2xl rounded-tr-2xl border-white text-white font-extrabold cursor-pointer hover:scale-105 transition active:scale-95">LOGIN</button>

</div>
<div className="writing  h-[300px]   mt-[280px] w-auto max-w-[350px] mx-6 lg:ml-[50px] "> 
<h1 className="text-3xl lg:text-5xl font-extrabold font-sans decoration-2 p-[5px]">YOUR OWN WEB DEVELOPER!</h1>

<p className="text-[18px] font-extrabold mt-[5px] pt-[5px] leading-relaxed">The last person you will need for web styling, editing, bug fixing, or developing.
</p>
</div>

<div className="buttonbottom  h-[100px] w-[200px] mt-[10px] ml-[90px] flex justify-center">
<button type="button" className=" h-[50px] w-[150px] bg-amber-50  border rounded-bl-2xl rounded-tr-2xl text-rose-400 font-extrabold cursor-pointer hover:scale-105 active:scale-95 transition">
  VIEW MORE
</button>
</div>
      </div>

    </div>
  );
}
