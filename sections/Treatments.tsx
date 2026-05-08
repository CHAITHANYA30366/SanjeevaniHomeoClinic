import { diseases } from '../constants/data'

export default function Treatments() {
  return (
    <section id="treatments" className="bg-gray-100 py-24 px-6">

      <div className="container-width">

        <h2 className="text-5xl font-bold text-center text-green-700 mb-16">
          Diseases We Treat
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {diseases.map((disease, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-2xl font-semibold text-green-700">
                {disease}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}