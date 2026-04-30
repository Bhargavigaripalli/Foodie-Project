  import { useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom"; 
import { motion } from "framer-motion"; 
 
const images = [ 
"https://img.freepik.com/premium-photo/collage-photos-with-different-pictures-food-including-steak-broccoli-french-fries_763111-244252.jpg", 
"https://png.pngtree.com/thumb_back/fh260/background/20241224/pngtree-a-chicken-drumstick-with-spices-and-herbs-deliciously-spiced-on-plate-image_16848852.png", 
"https://burst.shopifycdn.com/photos/berry-cheesecake.jpg", 
"https://png.pngtree.com/thumb_back/fh260/background/20240204/pngtree-vegetarian-hyderabadi-dum-biryani-ramadan-food-image_15591826.png", 
]; 
 
const featured = [ 
{ 
name: "Street Food", 
category: "veg", 
img: "https://w0.peakpx.com/wallpaper/805/956/HD-wallpaper-food-delicious-food-food-holidays-indian-indian-food-pav-bhaji-spicy-food-street-food-thumbnail.jpg", 
}, 
{ 
name: "Fast Food", 
category: "non-veg", 
img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38", 
}, 
{ 
name: "Indian Meals", 
category: "veg", 
img: "https://plus.unsplash.com/premium_photo-1712678280695-7525b7bf50d0", 
}, 
{ 
name: "Desserts", 
category: "veg", 
img: "https://images.unsplash.com/photo-1551024506-0bccd828d307", 
}, 
]; 
 
const testimonials = [ 
{ 
name: "Ravi Kumar", 
text: "The best restaurant experience I’ve ever had. Food was amazing!", 
img: "https://randomuser.me/api/portraits/men/32.jpg", 
}, 
{ 
name: "Ananya Sharma", 
text: "Simply delicious! The ambience and taste were perfect.", 
img: "https://randomuser.me/api/portraits/women/44.jpg", 
}, 
{ 
name: "John David", 
text: "One of a kind restaurant. Highly recommended for food lovers.", 
img: "https://randomuser.me/api/portraits/men/75.jpg", 
}, 
]; 
 
const AboutCard = () => ( 
<div className="container py-16 px-4"> 
<div className="bg-[#0f172a] rounded-2xl overflow-hidden grid md:grid-cols-2 items-center shadow-lg"> 
<img 
src="https://img.freepik.com/free-photo/top-view-table-full-delicious-food-composition_23-2149141353.jpg" 
className="w-full h-full object-cover" 
/> 
<div className="p-8"> 
<h2 className="text-3xl font-bold text-white mb-4"> 
We provide healthy food for your family 
</h2> 
<p className="text-gray-300 mb-3"> 
We create a unique dining experience with fresh ingredients and rich taste. 
</p> 
<p className="text-gray-300"> 
Food is not just taste — it is emotion. 
</p> 
</div> 
</div> 
</div> 
); 
 
const Home = () => { 
const [current, setCurrent] = useState(0); 
const [liked, setLiked] = useState({}); 
const navigate = useNavigate(); 
useEffect(() => { 
const interval = setInterval(() => { 
setCurrent((prev) => (prev + 1) % images.length); 
}, 3000); 
return () => clearInterval(interval); 
}, []); 
return ( 
<> 
{/* ---------------- HERO ---------------- */} 
<div className="relative h-[90vh] w-full overflow-hidden"> 
{images.map((img, index) => ( 
<img 
key={index} 
src={img} 
className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${ 
index === current ? "opacity-100" : "opacity-0" 
}`} 
/> 
))} 
<div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center text-center px-4"> 
<h1 className="text-5xl md:text-6xl font-bold text-white"> 
Discover <span className="text-orange-500">Delicious</span> Food 🍽️ 
</h1> 
<p className="text-gray-300 mt-4"> 
Taste the best dishes from around the world 
</p> 
<button 
onClick={() => navigate("/menu")} 
className="mt-6 bg-orange-500 px-6 py-3 rounded-full hover:bg-orange-600" 
> 
Explore Recipes 
</button> 
</div> 
</div> 
{/* ---------------- FEATURED ---------------- */} 
<div className="container py-16 px-4"> 
<h2 className="text-4xl font-bold text-center mb-10"> 
Featured Dishes   
</h2> 
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"> 
{featured.map((item, index) => ( 
<motion.div 
key={index} 
whileHover={{ scale: 1.05 }} 
className="bg-[#0f172a] rounded-2xl overflow-hidden relative cursor-pointer" 
onClick={() => navigate(`/menu?category=${item.category}`)} 
> 
<button 
onClick={(e) => { 
e.stopPropagation(); 
setLiked((prev) => ({ ...prev, [index]: !prev[index] })); 
}} 
className="absolute top-2 right-2" 
> 
{liked[index] ? "❤️" : "🤍"} 
</button> 
<img src={item.img} className="h-40 w-full object-cover" /> 
<div className="p-4 text-center text-white">{item.name}</div> 
</motion.div> 
))} 
</div> 
</div> 
{/* ---------------- VEG / NON VEG ---------------- */} 
<div className="container py-16 px-4"> 
<h2 className="text-4xl font-bold text-center mb-10"> 
Browse Categories 🍽️ 
</h2> 
<div className="grid md:grid-cols-2 gap-8"> 
{/* VEG */} 
<motion.div 
whileHover={{ scale: 1.05 }} 
className="relative rounded-2xl overflow-hidden cursor-pointer" 
onClick={() => navigate("/menu?category=veg")} 
> 
<img 
src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" 
className="w-full h-64 object-cover" 
/> 
<div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white"> 
<h3 className="text-3xl font-bold text-green-400"> 
Veg Dishes   
</h3> 
<button className="mt-3 bg-green-500 px-5 py-2 rounded-full"> 
View Menu 
</button> 
</div> 
</motion.div> 
 
<motion.div 
whileHover={{ scale: 1.05 }} 
className="relative rounded-2xl overflow-hidden cursor-pointer" 
onClick={() => navigate("/menu?category=non-veg")} 
> 
<img 
src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" 
className="w-full h-64 object-cover" 
/> 
<div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white"> 
<h3 className="text-3xl font-bold text-red-400"> 
Non-Veg Dishes   
</h3> 
<button className="mt-3 bg-red-500 px-5 py-2 rounded-full"> 
View Menu 
</button> 
</div> 
</motion.div> 
</div> 
</div> 
{/* ---------------- TESTIMONIALS ---------------- */} 
<div className="container py-16 px-4"> 
<h2 className="text-4xl font-bold text-center mb-10"> 
What Our Customers Say   
</h2> 
<div className="grid md:grid-cols-3 gap-6"> 
{testimonials.map((t, i) => ( 
<motion.div 
key={i} 
whileHover={{ scale: 1.05 }} 
className="bg-[#0f172a] border border-white/10 rounded-2xl p-6" 
> 
<div className="flex items-center gap-3 mb-3"> 
<img src={t.img} className="w-12 h-12 rounded-full" /> 
<h3 className="text-white font-semibold">{t.name}</h3> 
</div> 
<p className="text-gray-300 text-sm">"{t.text}"</p> 
</motion.div> 
))} 
</div> 
</div> 
{/* ---------------- ABOUT ---------------- */} 
<AboutCard /> 
{/* ---------------- FOOTER ---------------- */} 
<footer className="bg-[#020617] text-gray-300 mt-10"> 
<div className="text-center py-4 border-t border-white/10 text-sm"> 
© 2026 Foodie Developer. All Rights Reserved 
</div> 
</footer> 
</> 
); 
}; 
export default Home;

