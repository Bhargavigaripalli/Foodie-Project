 import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0f172a] to-black text-white">

      {/* HERO */}
      <div className="text-center py-20 px-4">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold"
        >
          About Our Restaurant 🍽️
        </motion.h1>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Where flavor meets passion — delivering unforgettable dining experiences
          with world-class cuisine and warm hospitality.
        </p>
      </div>

      {/* GLASS CARD SECTION */}
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center pb-20">

        {/* IMAGE */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          src="https://img.freepik.com/free-photo/top-view-table-full-delicious-food-composition_23-2149141353.jpg"
          className="rounded-2xl shadow-2xl border border-white/10"
        />

        {/* GLASS CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-4 text-orange-400">
            We Serve More Than Food ❤️
          </h2>

          <p className="text-gray-300 mb-4">
            Our journey started with a vision to redefine dining by blending
            tradition with modern culinary art. Every dish we serve is crafted
            with passion, precision, and premium ingredients.
          </p>

          <p className="text-gray-300 mb-4">
            From spicy street food to luxurious gourmet meals, we bring a world
            of flavors under one roof — designed to satisfy every craving.
          </p>

          <p className="text-gray-300">
            We believe dining is not just eating — it is an experience that
            connects people, culture, and emotions.
          </p>
        </motion.div>
      </div>

      {/* FEATURES SECTION */}
      <div className="container mx-auto px-4 pb-20 grid md:grid-cols-3 gap-6">

        {[
          { title: "Fresh Ingredients", desc: "Locally sourced and organic food materials." },
          { title: "Expert Chefs", desc: "World-class chefs crafting perfect dishes." },
          { title: "Fast Delivery", desc: "Hot and fresh food delivered quickly." },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold text-orange-400">
              {item.title}
            </h3>
            <p className="text-gray-400 mt-2">{item.desc}</p>
          </motion.div>
        ))}

      </div>

      {/* FOOTER CTA */}
      <div className="text-center pb-20">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Taste Something Amazing?
        </h2>

        <button
          onClick={() => (window.location.href = "/menu")}
          className="bg-orange-500 px-6 py-3 rounded-full hover:bg-orange-600 transition"
        >
          Explore Menu
        </button>
      </div>
    </div>
  );
};

export default About;