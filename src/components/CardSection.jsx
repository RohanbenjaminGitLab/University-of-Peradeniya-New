import { motion } from "framer-motion";

export default function CardSection() {
  const features = [
    {
      title: "Ph.D. in International Relations",
      year: "2010 - 2013",
      desc: "Senior Lecturer, Department of Political Science, Faculty of Arts",
      icon: "🎓",
    },
    {
      title: "Master of Law in International Relations",
      year: "2007 - 2010",
      desc: "Senior Lecturer, Department of Political Science, Faculty of Arts",
      icon: "📘",
    },
    {
      title: "B.A in Political Science",
      year: "1997 – 2001",
      desc: "Senior Lecturer, Department of Political Science, Faculty of Arts",
      icon: "📚",
    },
  ];

  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-blue-50 to-white">
      
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-2xl md:text-4xl font-extrabold text-center text-blue-800 mb-12"
      >
        Academic Qualifications
      </motion.h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto px-5">

        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative group"
          >

            {/* Glow */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 blur-md opacity-20 group-hover:opacity-40 transition"></div>

            {/* Card */}
            <div className="relative bg-white rounded-xl p-6 shadow-lg border border-gray-100">

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.15 }}
                className="text-3xl mb-3"
              >
                {f.icon}
              </motion.div>

              <h3 className="text-lg md:text-xl font-bold text-blue-700">
                {f.title}
              </h3>

              <p className="text-sm font-semibold text-gray-500 mt-1">
                {f.year}
              </p>

              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {f.desc}
              </p>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}