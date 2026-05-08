import Image from 'next/image'

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-gray-100 py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-green-700 mb-16">
          Clinic Gallery
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="/clinicpic1.jpeg"
              alt="Clinic"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="/clinicpic2.jpeg"
              alt="Clinic"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="/clinicpic3.jpeg"
              alt="Clinic"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>

    </section>
  )
}