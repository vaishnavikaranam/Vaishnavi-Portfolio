import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

function Contact2() {
  return (
    <section id="contact" className="bg-slate-950 text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 tracking-tight">
          Let's Connect
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-300 text-lg leading-relaxed mb-12">
              I'm always interested in hearing about new opportunities and interesting projects.
              Feel free to reach out if you'd like to collaborate or just say hello!
            </p>

            <div className="space-y-6">
              <a
                href="mailto:karanamvaishnavi6@gmail.com"
                className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-slate-800 transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-medium">karanamvaishnavi6@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+917416465035"
                className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-slate-800 transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="font-medium">+91 7416465035</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-medium">Annamayya, Andhra Pradesh</p>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/vaishnavikaranam/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-slate-800 transition-colors">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">LinkedIn</p>
                  <p className="font-medium">linkedin.com/in/vaishnavikaranam</p>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-slate-900 p-8 md:p-12 rounded-lg border border-slate-800">
            <h3 className="text-2xl font-bold text-white mb-6">Quick Contact</h3>
            <p className="text-slate-400 mb-8">
              Have a question or opportunity? I'd love to hear from you. Send me an email and I'll get back to you as soon as possible.
            </p>

            <a
              href="mailto:karanamvaishnavi6@gmail.com"
              className="inline-block px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-slate-100 transition-colors"
            >
              Send Email
            </a>

            <div className="mt-12 pt-8 border-t border-slate-800">
              <p className="text-slate-500 text-sm mb-4">Follow me on</p>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/vaishnavikaranam/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:karanamvaishnavi6@gmail.com"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-12 border-t border-slate-800 text-center text-slate-500">
        <p>© 2025 Karanam Vaishnavi. All rights reserved.</p>
      </footer>
    </section>
  );
}

export default Contact2;
