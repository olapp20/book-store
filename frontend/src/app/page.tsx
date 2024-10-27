import Image from "next/image";



export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <header className="w-full flex flex-col shadow-md">
      <div className="flex justify-between items-center p-4 bg-[#3A2F6F] text-white">
          <h1 className="instrumentserif" style={{ fontSize: '28px' }}>Raamatupood</h1>
          <button className="bg-[#E31A7E] rounded-full text-white rounded px-4 py-2 hover:bg-[#C40079] transition">
            Logi välja
          </button>
        </div>
      <div className="w-full bg-[#4AAEC5] py-3"> 
        <nav className="flex justify-center gap-10">
          <a href="#" className="hover:text-[#E31A7E]">Kultuur ja ühiskond</a>
          <a href="#" className="hover:text-[#E31A7E]">Õppekirjandus</a>
          <a href="#" className="hover:text-[#E31A7E]">Teaduskirjandus</a>
          <a href="#" className="hover:text-[#E31A7E]">Hobid</a>
        </nav>
      </div>
      </header>

      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Raamatupood
          </a>
        </div>
      </main>

    </div>
  );
}
