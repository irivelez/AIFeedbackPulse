export function TestimonialsSection() {
  return (
    <section id="testimonials" className="mb-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">What Technology Leaders Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-900">Juan Martinez</h3>
              <p className="text-sm text-gray-600">CTO, Logistics Company</p>
            </div>
          </div>
          <p className="text-gray-600 italic">
            "The assessment helped us identify our readiness for AI adoption. We've since implemented an inventory forecasting system that has reduced our stockouts by 35%."
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-900">Ana Silva</h3>
              <p className="text-sm text-gray-600">IT Manager, Manufacturing</p>
            </div>
          </div>
          <p className="text-gray-600 italic">
            "As a traditional manufacturer, we were hesitant about AI. The personalized insights showed us where to start without disrupting our existing operations."
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-900">Carlos Mendez</h3>
              <p className="text-sm text-gray-600">Tech Support Lead, Healthcare</p>
            </div>
          </div>
          <p className="text-gray-600 italic">
            "The industry benchmarking was eye-opening. We discovered we were behind our competitors in data utilization, which prompted us to prioritize our data strategy."
          </p>
        </div>
      </div>
    </section>
  );
}
