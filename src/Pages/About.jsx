
import React from 'react'
import MainLayout from '../Layouts/MainLayout'
import PageTitle from '../Components/PageTitle'

function Contact() {
  return (
    <MainLayout>

      <PageTitle
        title="About Us"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

        {/* Contact Information */}
        <div className="bg-white p-6 rounded-lg shadow-sm">

          <h2 className="text-xl font-bold text-brown mb-4">
            Contact Information
          </h2>

          <p className="mb-4">
            Address: Bangkok, Thailand
          </p>

          <p className="mb-4">
            Telephone: 02-000-0000
          </p>

          <p>
            Email: info@example.com
          </p>

        </div>

        {/* Contact Form */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
        
       <img
        src="/images/about.jpg"
        alt="Morning Bake Bakery"
        className="w-full max-w-3xl mx-auto mt-8 rounded-xl shadow-lg"
         />


        </div>

      </div>

    </MainLayout>
  )
}

export default Contact
