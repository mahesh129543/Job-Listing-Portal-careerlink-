// import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
// import { FaBehance, FaDribbble, FaInstagram } from "react-icons/fa";
// import { useState } from "react";
// import emailjs from "@emailjs/browser";

// const TAGS = [
//   "UI/UX design",
//   "Web design",
//   "Design system",
//   "Graphic design",
//   "Other",
// ];

// const Contact = () => {
//   const [selectedTag, setSelectedTag] = useState("UI/UX design");
//   const [form, setForm] = useState({ name: "", email: "", message: "" });

//   const serviceId = import.meta.env.VITE_SERVICE_ID;
//   const templateId = import.meta.env.VITE_TEMPLATE_ID;
//   const publicKey = import.meta.env.VITE_PUBLIC_KEY;

//   function handleTagClick(tag) {
//     setSelectedTag(tag);
//   }

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     emailjs.send(serviceId, templateId, form, publicKey).then((res) => {
//       console.log("this the response", res);
//     });
//     alert("Message sent!");
//     setForm({ name: "", email: "", message: "" });
//   }

//   return (
//     <section className="w-full bg-[#F8FAFC] py-16 flex justify-center px-6">

//       <div className="w-full max-w-6xl bg-[#0A3D4C] rounded-3xl shadow-xl flex flex-col lg:flex-row gap-10 p-8 lg:p-12">

//         {/* LEFT SIDE */}
//         <div className="flex-1 text-white flex flex-col justify-center gap-6">
//           <h2 className="text-3xl md:text-4xl font-bold leading-tight">
//             Let's talk on something{" "}
//             <span className="text-teal-400">great</span> together
//           </h2>

//           <div className="flex flex-col gap-3 text-sm md:text-base">
//             <div className="flex items-center gap-3">
//               <FaEnvelope className="text-teal-400" />
//               <span>careerlink@gmail.com</span>
//             </div>

//             <div className="flex items-center gap-3">
//               <FaPhoneAlt className="text-teal-400" />
//               <span>+14 123 456 789</span>
//             </div>

//             <div className="flex items-center gap-3">
//               <FaMapMarkerAlt className="text-teal-400" />
//               <span>Gate no.2 Minal, Bhopal</span>
//             </div>
//           </div>

//           <div className="flex gap-5 text-2xl mt-2">
//             <a href="#" className="hover:text-teal-400 transition">
//               <FaBehance />
//             </a>
//             <a href="#" className="hover:text-teal-400 transition">
//               <FaDribbble />
//             </a>
//             <a href="#" className="hover:text-teal-400 transition">
//               <FaInstagram />
//             </a>
//           </div>
//         </div>

//         {/* RIGHT SIDE FORM */}
//         <div className="flex-1 bg-white rounded-2xl shadow-lg p-6 lg:p-8">

//           {/* TAGS */}
//           <div className="flex flex-wrap gap-2 mb-5">
//             {TAGS.map((tag) => (
//               <button
//                 key={tag}
//                 type="button"
//                 className={`px-4 py-1 rounded-full text-sm border transition
//                 ${
//                   tag === selectedTag
//                     ? "bg-teal-500 text-white border-teal-500"
//                     : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
//                 }`}
//                 onClick={() => handleTagClick(tag)}
//               >
//                 {tag}
//               </button>
//             ))}
//           </div>

//           {/* FORM */}
//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">

//             <input
//               type="text"
//               name="name"
//               placeholder="Your Name"
//               required
//               className="border-b-2 border-gray-200 py-2 px-2 focus:outline-none focus:border-teal-400"
//               value={form.name}
//               onChange={handleChange}
//             />

//             <input
//               type="email"
//               name="email"
//               placeholder="yourmail@gmail.com"
//               required
//               className="border-b-2 border-gray-200 py-2 px-2 focus:outline-none focus:border-teal-400"
//               value={form.email}
//               onChange={handleChange}
//             />

//             <textarea
//               name="message"
//               rows={3}
//               placeholder="Type your message here..."
//               className="border-b-2 border-gray-200 py-2 px-2 focus:outline-none focus:border-teal-400"
//               value={form.message}
//               onChange={handleChange}
//               required
//             />

//             <button
//               type="submit"
//               className="bg-teal-500 text-white font-semibold py-3 rounded-xl mt-3 hover:bg-[#0A3D4C] transition"
//             >
//               Send Message
//             </button>

//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;