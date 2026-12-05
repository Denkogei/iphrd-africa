// src/pages/Programmes/SupportYouthPeace.jsx
const SupportYouthPeace = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-iphrd-green to-green-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full mb-5">
            <span className="text-white text-xs font-medium">Programmes</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            SUPPORT TO YOUTH PEACE INITIATIVES
          </h1>
          <div className="w-20 h-0.5 bg-white mx-auto"></div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Intro */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-4">
            <p className="text-gray-700 leading-relaxed">
              Across the Horn of Africa and East Africa, young people are already working to build peace in their communities. What many of them lack is not vision or skill, but resources. IPHRD-Africa's Support to Youth Peace Initiatives programme exists to close that gap.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Through targeted mini-grants, we back youth-led initiatives, with a particular focus on young women leaders, so that the knowledge and skills gained in our trainings turn into real, community-based action. The programme tackles the funding challenges that so often hold youth-led work back, and it creates platforms where young leaders can apply what they have learned, grow their influence, and lead change on their own terms.
            </p>
          </div>

          {/* Our Reach So Far */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Reach So Far</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              To date, we have supported 13 youth-led peace initiatives across four countries:
            </p>
            <ul className="space-y-3">
              {[
                "Kenya: 7 initiatives",
                "Ethiopia: 2 initiatives",
                "Somalia: 2 initiatives",
                "South Sudan: 2 initiatives",
              ].map((item) => (
                <li key={item} className="flex items-start">
                  <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-iphrd-green" />
                  <span className="ml-3 text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              Each of these initiatives is led by young people who understand their communities' challenges first-hand and are best placed to respond to them.
            </p>
          </div>

          {/* Why It Matters */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why It Matters</h2>
            <p className="text-gray-700 leading-relaxed">
              Young people, and young women in particular, are often left out of peace and decision-making spaces, and small grants can be hard to come by. By investing directly in youth-led solutions, IPHRD-Africa is helping to build a new generation of confident, capable leaders who are shaping lasting peace from the ground up.
            </p>
          </div>

          {/* Closing */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <p className="text-gray-700 leading-relaxed">
              Join us in backing the next generation of peacebuilders. Get in touch to learn more, partner with us, or support the work.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SupportYouthPeace;