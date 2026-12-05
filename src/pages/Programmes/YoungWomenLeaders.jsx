// src/pages/YoungWomenLeaders.jsx
const YoungWomenLeaders = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-iphrd-green to-green-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full mb-5">
            <span className="text-white text-xs font-medium">Women Empowerment</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">YOUNG WOMEN LEADERS MEDIATION PROJECT</h1>
          <div className="w-20 h-0.5 bg-white mx-auto"></div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Intro */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <p className="text-gray-700 leading-relaxed">
              IPHRD-Africa is implementing a project that seeks to build and enhance the mediation capacities of young women leaders in the Great Lakes and Horn of Africa.
            </p>
          </div>

          {/* Overview */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              The Project seeks to build and enhance the mediation capacities of youth leaders and especially
              young women who are in leadership positions in the Horn of Africa, more particularly in Kenya,
              Ethiopia, South Sudan and Somalia, to prepare them to effectively engage in mediation, dialogue
              and advocacy efforts in their communities, and at national, regional and continental levels.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              The project targets youth with specific focus on young women and young men between the ages of
              18–30 years, and in some specific cases, up to 35 years.
            </p>
          </div>

          {/* Activities */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Activities</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The project seeks to build and enhance the capacity of youth leaders through:
            </p>
            <ul className="space-y-3">
              {[
                "Training on mediation and negotiation",
                "Regional advocacy visits for young women",
                "Regional policy dialogues on young women's engagement in peace processes",
                "Mediation mentorship",
                "Research, documentation and publication of experiences of women in mediation",
                "Support to youth peace initiatives at county level",
              ].map((item) => (
                <li key={item} className="flex items-start">
                  <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-iphrd-green" />
                  <span className="ml-3 text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default YoungWomenLeaders;