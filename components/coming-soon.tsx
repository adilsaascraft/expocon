export default function ComingSoon() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-primary-dark px-6">
      <div className="max-w-3xl text-center text-white">
        {/* Logo */}
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-black text-2xl font-bold shadow-xl">
          🚀
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Coming Soon
        </h1>

        <p className="mt-6 text-lg md:text-xl text-zinc-400 leading-relaxed">
          We are building something amazing. Stay tuned for a fresh experience
          that will launch very soon.
        </p>

        {/* Countdown Cards */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '12', label: 'Days' },
            { value: '08', label: 'Hours' },
            { value: '45', label: 'Minutes' },
            { value: '30', label: 'Seconds' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5"
            >
              <h2 className="text-3xl font-bold">{item.value}</h2>
              <p className="mt-2 text-sm text-zinc-400">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Email Signup */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-80 rounded-xl bg-white/10 border border-white/20 px-5 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white"
          />

          <button className="rounded-xl bg-white px-6 py-3 font-semibold text-black hover:bg-zinc-200 transition">
            Notify Me
          </button>
        </div>

        {/* Social */}
        <div className="mt-10 text-sm text-zinc-500">
          © 2026 Your Company. All rights reserved.
        </div>
      </div>
    </main>
  )
}
