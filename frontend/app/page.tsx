export default function Home() {
  return (
    <main>
      <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-indigo-600 text-center bg-indigo-100 p-10 rounded-full">
        LearnVision AI
      </h1>

      <p className="text-2xl text-blue-600 text-center p-5">
        Turn your PDFs into videos.
      </p>
      <div className=" flex justify-center  ">
        <button
          type="button"
          disabled
          className=" bg-blue-600 hover:bg-blue-800 motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-200 text-white font-bold rounded-lg py-4 px-8"
        >
          Get Started
        </button>
      </div>
    </main>
  );
}
