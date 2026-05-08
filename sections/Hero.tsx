import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center"
    >

      <Image
        src="/h.jpeg"
        alt="Hero"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-white">

        <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-3xl">
          Natural Healing Through Homeopathy
        </h1>

        <p className="mt-8 text-xl max-w-2xl leading-9">
          Trusted treatment for chronic and acute diseases
          using safe and natural homeopathic medicines.
        </p>

        <button className="mt-10 bg-green-600 hover:bg-green-700 transition px-8 py-4 rounded-2xl text-lg font-semibold">
          Book Appointment
        </button>

      </div>

    </section>
  )
}