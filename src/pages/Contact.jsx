 import { motion } from "framer-motion";

const team = [
  {
    name: "Aarav Sharma",
    role: "Head Chef",
    img: "https://thumbs.dreamstime.com/b/beautiful-chef-crossed-arms-white-background-29798010.jpg",
  },
  {
    name: "Neha Verma",
    role: "Sous Chef",
    img: "https://img.freepik.com/free-photo/chef-making-ok-sign-white-background_1368-2804.jpg?w=740",
  },
  {
    name: "Rohit Kumar",
    role: "Kitchen Manager",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQja1ea0Y0VHdmoo4Z7WGM1j5lDI80OZdKAmw",
  },
  {
    name: "Priya Reddy",
    role: "Pastry Chef",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwdkCg8O2UgBuj6PPNdhpQ5vLCVngw76LYAQ",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white px-6 py-14">

      {/* HEADER */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Meet Our Team 👨‍🍳</h1>
        <p className="text-gray-400 mt-2">
          The passionate chefs behind your delicious meals
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">

        {team.map((person, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-lg backdrop-blur-xl transition-all duration-300"
          >
            {/* FIXED IMAGE */}
            <div className="w-full h-56 bg-black flex items-center justify-center overflow-hidden">
              <img
                src={person.img}
                alt={person.name}
                className="w-full h-full object-contain p-2"
              />
            </div>

            {/* TEXT */}
            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold">{person.name}</h2>
              <p className="text-gray-400 text-sm">{person.role}</p>
            </div>
          </motion.div>
        ))}

      </div>

      {/* CONTACT INFO */}
      <div className="mt-16 text-center">
        <h2 className="text-2xl font-bold mb-3">Get in Touch 📞</h2>
        <p className="text-gray-400">Email: foodie.support@example.com</p>
        <p className="text-gray-400">Phone: +91 98765 43210</p>
      </div>

    </div>
  );
};

export default Contact;