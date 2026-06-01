'use client'

const locations = [
  {
    name: 'Mumbai Campus',
    address: 'Coming Soon',
    phone: 'Coming Soon',
    hours: 'Coming Soon',
    email: 'Coming Soon',
    comingSoon: true,
    highlight: true,
  },
  {
    name: 'Ahmedabad Campus Office',
    address: 'A-1, Drive In Tenaments, Thaltej Road, Ahmedabad, Ahmadabad City, Gujarat, India, 380054',
    phone: '+91 9099 922 544',
    hours: 'Mon to Fri - 8 am to 2.30 pm',
    email: 'contact@cuddlecrew.com',
    comingSoon: false,
    highlight: false,
  },
  {
    name: 'Gandhinagar Campus',
    address: 'Coming Soon',
    phone: 'Coming Soon',
    hours: 'Coming Soon',
    email: 'Coming Soon',
    comingSoon: true,
    highlight: true,
  },
]

const LocationsSection = () => {
  return (
    <section id="locations" className="section-padding text-center relative z-10 bg-pure-white rounded-xl shadow-lg mb-10">
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-deep-blue mb-20 relative inline-block">
          Visit Our Happy Homes!
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 w-0 h-1.5 bg-cuddle-pink rounded-full group-[.is-visible]/section:w-[70px] animate-draw-line"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {locations.map((location, index) => (
            <div 
              key={index}
              className={`location-card relative overflow-hidden bg-pure-white rounded-xl p-6 md:p-9 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl text-left ${location.comingSoon ? 'opacity-70' : ''} ${location.highlight ? 'bg-sky-blue border-2 border-deep-blue' : ''}`}
            >
              {location.comingSoon && (
                <div className="absolute top-5 right-[-45px] bg-deep-blue text-pure-white py-1 px-10 text-sm font-bold rotate-45 shadow-md z-10 font-nunito">
                  Coming Soon
                </div>
              )}
              <h3 className="font-baloo font-extrabold text-xl md:text-3xl text-deep-blue mb-4">{location.name}</h3>
              <p className="font-nunito text-sm md:text-lg text-text-dark mb-2 flex items-start">
                <i className="fas fa-map-marker-alt text-deep-blue w-5 mr-2 mt-1 text-center"></i>
                {location.address}
              </p>
              <p className="font-nunito text-sm md:text-base text-text-dark mb-2 flex items-start">
       <i className="fas fa-phone-alt text-deep-blue w-5 mr-2 mt-1 text-center scale-x-[-1]"></i>
                {location.phone}
              </p>
              <p className="font-nunito text-sm md:text-base text-text-dark mb-2 flex items-start">
                <i className="fas fa-clock text-deep-blue w-5 mr-2 mt-1 text-center"></i>
                {location.hours}
              </p>
              <p className="font-nunito text-sm md:text-base text-text-dark flex items-start">
                <i className="fas fa-envelope text-deep-blue w-5 mr-2 mt-1 text-center"></i>
                {location.email}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LocationsSection