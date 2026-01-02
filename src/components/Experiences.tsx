import { Briefcase, Calendar } from 'lucide-react';

function Experience() {
  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          Internship Experience
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Briefcase className="text-white" size={32} />
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      Android Application Development
                    </h3>
                    <p className="text-blue-600 font-semibold text-lg mb-2">NSIC</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar size={16} />
                      <span className="font-medium">March 2024 - April 2024</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-slate-700">
                  <p className="leading-relaxed">
                    Gained hands-on experience in Android application development, learning
                    how Android applications work from the ground up.
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Learned Kotlin programming language for Android development</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Implemented UI screens using Kotlin and Android Studio</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Understood the Android application lifecycle and architecture</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                    Kotlin
                  </span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                    Android Development
                  </span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                    UI Development
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
