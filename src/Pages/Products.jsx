
import React from 'react'
import MainLayout from '../Layouts/MainLayout'
import PageTitle from '../Components/PageTitle'

const Products= () => {

  const photos = [
    {
      id: 1,
      title: 'Team Meeting',
      image: '/images/sourdough.jpg',
    },
    {
      id: 2,
      title: 'Training Workshop',
      image: '/images/muffin.jpg',
    },
    {
      id: 3,
      title: 'Our Office',
      image: '/images/croissant.jpg',
    },

  ]

  return (
    <MainLayout>

      <PageTitle title="Products" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">

        {photos.map((photo) => (
          <div key={photo.id} className="text-center">

            <img
              src={photo.image}
              alt={photo.title}
              className="w-full h-48 object-cover rounded-lg"
            />

            <h3 className="mt-2 text-center">
              {photo.title}
            </h3>

          </div>
        ))}

      </div>

    </MainLayout>
  )
}

export default Products
