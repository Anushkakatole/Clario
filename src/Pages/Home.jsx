import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="w-screen h-screen bg-cover bg-center flex flex-col justify-center items-center text-black"
      style={{ backgroundImage: "url('/h1.jpg')" }}
    >
      <h1 className='text-8xl text-blue-700'>Welcome to Clario</h1>
      <h1 className='text-6xl uppercase mt-7'>stay organized! stay focused!</h1>
      <p className='text-xl mt-7'>Manage your tasks efficiently with our intuitive interface. <br /></p>
      <p>Achieve your goals - one step at a time.</p>
      <Link to="/Front">
        <button className='bg-blue-500 text-white py-2 px-4 mt-5 rounded'>Get Started ...</button>
      </Link>
    </div>
  );
}

export default Home;
