import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, MapPin, Phone, Heart } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHome,
  faPhone,
  faMapMarkerAlt,
  faHeadset,
} from '@fortawesome/free-solid-svg-icons'

const Contact = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-9 py-8">
        <ul className="flex items-center gap-2 text-sm font-medium">
          <Link
            to="/"
            className="flex items-center gap-1 hover:text-red-600 transition-colors"
          >
            <FontAwesomeIcon icon={faHome} size="xs" /> Home
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <li className="text-gray-400">Contact</li>
        </ul>

        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          {/* LEFT COLUMN: Info & Form */}
          <div className="lg:w-1/2 space-y-12">
            {/* Contact Info */}
            <section className="space-y-8">
              <h2 className="text-xl font-bold uppercase tracking-widest text-black">
                Contact Info
              </h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="text-red-600 mt-1">
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="text-xl"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Address</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      Manigram 6, Tilottama Butwal Nepal
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="text-red-600 mt-1">
                    <FontAwesomeIcon icon={faPhone} className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Phone</h4>
                    <p className="text-gray-500 text-sm">
                      125-711-811 | 125-668-886
                    </p>
                  </div>
                </div>

                {/* Support */}
                <div className="flex gap-4">
                  <div className="text-red-600 mt-1">
                    <FontAwesomeIcon icon={faHeadset} className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Support</h4>
                    <p className="text-gray-500 text-sm">
                      Support.shova@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Message Form */}
            <section className="space-y-8">
              <h2 className="text-xl font-bold uppercase tracking-widest text-black">
                Send Message
              </h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows="5"
                    className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-red-500 resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-[#ca1515] text-white font-bold uppercase text-xs tracking-widest px-8 py-4 rounded-full hover:bg-black transition-colors"
                >
                  Send Message
                </button>
              </form>
            </section>
          </div>

          {/* RIGHT COLUMN: Map */}
          <div className="lg:w-1/2 h-150 lg:h-auto rounded-lg overflow-hidden border">
            <iframe
              title="Google Map"
              src="https://maps.google.com/maps?q=Butwal,Nepal&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
