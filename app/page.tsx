import Image from "next/image";

export default function Home() {
  return (
    <>
      <header className="w-full h-20 bg-gray-800 flex flex-col justify-between text-gray-400 font-myfont text-sm">
        <div className="w-full h-10 items-center flex">
          <div>
            <h1 className="ml-2 text-white text-xl">FRAGMENT</h1>
          </div>
        </div>
        <div className="w-full h-8 p-2 flex items-center">
          <h2 className="p-2">Collections</h2>
          <h2 className="p-2">Fragment</h2>
          <h2 className="p-2">Gifts</h2>
          <h2 className="p-2">Rent</h2>
          <h2 className="p-2 border-b-3 border-sky-600 text-white">Deals<span className="ml-2 px-1 bg-sky-600 text-xs rounded">New</span></h2>
        </div>
      </header>
      <main className="w-full h-screen bg-gray-900">
        
      </main>
    </>
  );
}
