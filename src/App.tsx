import hero from "./assets/hero.png";
function App() {
  return (
    <>
      <h1 className="text-4xl font-bold text-red-500 text-center">
        Tailwind is working
      </h1>
      <img src={hero} alt="hero" className="w-full h-auto" />
    </>
  );
}

export default App;
