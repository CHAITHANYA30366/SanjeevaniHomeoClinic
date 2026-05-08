import { testimonials } from '../constants/data'

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white">

      <div className="container-width">

        <h2 className="text-5xl font-bold text-center text-green-700 mb-16">
          Patient Testimonials
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-gray-100 p-10 rounded-3xl shadow-lg"
            >
              <p className="text-lg leading-8">
                “{item.review}”
              </p>

              <h3 className="mt-6 text-xl font-bold text-green-700">
                {item.name}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}