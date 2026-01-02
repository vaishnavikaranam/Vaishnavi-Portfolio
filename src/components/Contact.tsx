import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          Get In Touch
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-4xl mx-auto">
          <p className="text-center text-lg text-slate-600 mb-12">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology!
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                    <a
                      href="mailto:karanamvaishnavi6@gmail.com"
                      className="text-blue-600 hover:underline"
                    >
                      karanamvaishnavi6@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Phone</h3>
                    <a
                      href="tel:+917416465035"
                      className="text-blue-600 hover:underline"
                    >
                      +91 7416465035
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Location</h3>
                    <p className="text-slate-700">Annamayya, Andhra Pradesh</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Linkedin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">LinkedIn</h3>
                    <a
                      href="https://www.linkedin.com/in/vaishnavikaranam/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      linkedin.com/in/vaishnavikaranam
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
              <p className="mb-6 leading-relaxed opacity-90">
                Whether you have a question, opportunity, or just want to say hello,
                I'll try my best to get back to you!
              </p>
              <a
                href="mailto:karanamvaishnavi6@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
              >
                <Send size={20} />
                Send Message
              </a>

              <div className="mt-8 pt-8 border-t border-white/20">
                <p className="text-sm opacity-75 mb-4">Follow me on social media:</p>
                <div className="flex gap-4">
                  <a
                    href="https://www.linkedin.com/in/vaishnavikaranam/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="mailto:karanamvaishnavi6@gmail.com"
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-slate-200 text-center text-slate-600">
        <p className="mb-2">Built with React & Tailwind CSS</p>
        <p className="text-sm">2025 Karanam Vaishnavi. All rights reserved.</p>
      </footer>
    </section>
  );
}

export default Contact;
