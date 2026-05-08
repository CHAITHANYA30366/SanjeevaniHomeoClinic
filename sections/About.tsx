import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">

      <div className="container-width grid md:grid-cols-2 gap-16 items-center">

        <Image
          src="/doctor.png"
          alt="Doctor"
          width={500}
          height={500}
          className="rounded-3xl shadow-2xl"
        />

        <div>

          <h2 className="text-5xl font-bold text-green-700 mb-8">
            About Doctor
          </h2>

          <p className="text-lg leading-9">
            Dr. Phanindra Motupally is an experienced homeopathy specialist with over
            expertise in natural treatment for chronic diseases,
            allergies, asthma, migraine and skin disorders.
          </p>

          <div className="mt-10 space-y-4 text-lg">
            <p><strong>Qualification:</strong> BHMS</p>
            
            <p><strong>Speciality:</strong> Chronic Disease Treatment</p>
          </div>

        </div>

      </div>

    </section>
  )
}