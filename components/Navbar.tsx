import Image from 'next/image'

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO + NAME */}

        <div className="flex items-center gap-4">

          <Image
            src="/logo.png"
            alt="Clinic Logo"
            width={60}
            height={60}
            className="object-contain"
          />

          <div>

            <h1 className="text-3xl font-bold text-green-700 leading-tight">
              Sanjeevani
            </h1>

            <p className="text-sm text-gray-600">
              Homoeo Clinic
            </p>

          </div>

        </div>

        {/* NAVIGATION */}

        <nav className="hidden md:flex gap-8 text-lg font-medium">

          <a href="#home" className="hover:text-green-700 transition">
            Home
          </a>

          <a href="#about" className="hover:text-green-700 transition">
            About
          </a>

          <a href="#treatments" className="hover:text-green-700 transition">
            Treatments
          </a>

          <a href="#gallery" className="hover:text-green-700 transition">
            Gallery
          </a>

          <a href="#contact" className="hover:text-green-700 transition">
            Contact
          </a>

        </nav>

      </div>

    </header>
  )
}