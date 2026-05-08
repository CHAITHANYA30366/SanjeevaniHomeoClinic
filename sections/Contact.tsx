import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="bg-green-700 text-white py-24 px-6">

      <div className="container-width text-center">

        <h2 className="text-5xl font-bold mb-12">
          Contact Us
        </h2>

        <div className="space-y-6 text-xl">

          <div className="flex justify-center items-center gap-4">
            <FaPhoneAlt />
            <p>+91 9490204313</p>
          </div>

          <div className="flex justify-center items-center gap-4">
            <FaEnvelope />
            <p>Phanindramotupally.com</p>
          </div>

          <div className="flex justify-center items-center gap-4">
            <FaMapMarkerAlt />
            <p>Hyderabad, Telangana</p>
          </div>

        </div>

      </div>

    </section>
  )
}