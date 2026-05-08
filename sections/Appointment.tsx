export default function Appointment() {
    return (
      <section className="py-24 px-6 bg-white">
  
        <div className="container-width max-w-3xl">
  
          <h2 className="text-5xl font-bold text-center text-green-700 mb-16">
            Book Appointment
          </h2>
  
          <form className="space-y-6">
  
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-4 rounded-xl"
            />
  
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border p-4 rounded-xl"
            />
  
            <textarea
              placeholder="Describe Your Problem"
              className="w-full border p-4 rounded-xl h-40"
            />
  
            <button className="bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800">
              Submit
            </button>
  
          </form>
  
        </div>
  
      </section>
    )
  }