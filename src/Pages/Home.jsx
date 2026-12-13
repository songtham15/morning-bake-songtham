import MainLayout from '../Layouts/MainLayout'
import { Link } from 'react-router-dom'



function Home() {
  return (
    <MainLayout>

        <section className="mt-8">
       <h2 className="text-3xl font-bold text-brown-900  md:text-4xl">
          Welcome to Morning Bake
        </h2>
        </section>

      <section className="rounded-xl  px-6 py-16 text-center">

       <img
        src="/images/home.jpeg"
        alt="Morning Bake Bakery"
        className="w-full max-w-3xl mx-auto mt-8 rounded-xl shadow-lg"
         />

        
        <Link to="/Products"className="mt-6 inline-block rounded-lg
             bg-teal-700 px-6 py-3 text-white
             hover:bg-teal-800"
>
  Products
</Link>

      </section>


    </MainLayout>
  )
}

export default Home