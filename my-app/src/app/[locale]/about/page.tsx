import React from "react";

export default async function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-purple-100 opacity-50 blur-3xl mix-blend-multiply pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 w-[600px] h-[600px] rounded-full bg-emerald-50 opacity-50 blur-3xl mix-blend-multiply pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-bold tracking-widest text-purple-700 uppercase mb-4 block">
              About Us
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              Empowering careers <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-indigo-600">
                through technology.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 mb-10 leading-relaxed">
              AIJob.tj is Tajikistan&apos;s premier recruitment platform. We blend cutting-edge AI recommendations with an editorial-first approach to help professionals and companies find their perfect match.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-[#faf8f4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-extrabold text-gray-900">12k+</p>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-2">Active Users</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-gray-900">450+</p>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-2">Companies</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-gray-900">1.2M</p>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-2">Applications</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-gray-900">98%</p>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-2">Hire Rate</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-tr from-purple-100 to-indigo-50 p-8 flex flex-col justify-end">
                 <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-white">
                   <p className="text-sm font-semibold text-purple-700 uppercase tracking-widest mb-2">Our Mission</p>
                   <h3 className="text-2xl font-bold text-gray-900">To create economic opportunity for every member of the global workforce.</h3>
                 </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Redefining how recruitment works.</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                For too long, the hiring process has been broken. Resumes get lost in black holes, recruiters spend countless hours sorting through unqualified candidates, and talented individuals miss out on life-changing opportunities.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                We built AIJob.tj to change that. By leveraging advanced machine learning algorithms and a pristine user experience, we ensure that the right people meet the right companies at exactly the right time.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="text-gray-700 font-medium">Smart AI Job Matching</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="text-gray-700 font-medium">Verified Companies & Opportunities</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="text-gray-700 font-medium">Seamless Communication</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 py-20 lg:py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-400">The principles that guide our everyday decisions and shape our platform.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation First</h3>
              <p className="text-gray-400 leading-relaxed">
                We constantly push the boundaries of what&apos;s possible, utilizing modern tech stacks and AI to solve real-world recruitment problems.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Trust & Transparency</h3>
              <p className="text-gray-400 leading-relaxed">
                We believe in creating a safe, transparent ecosystem where job seekers and employers can interact with absolute confidence.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">User-Centric Excellence</h3>
              <p className="text-gray-400 leading-relaxed">
                Every pixel we design and every line of code we write is aimed at providing an unparalleled, beautiful experience for our users.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
