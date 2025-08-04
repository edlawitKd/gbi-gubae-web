import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function CardComponent({ icon, title, subtitle, link }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-between p-4 lg:mx-32 sm:mx-20 bg-white rounded-2xl shadow-md border hover:shadow-lg transition-all cursor-pointer"
      onClick={() => link && navigate(link)}
    >
    <div className="flex items-center space-x-4 ">
        <div className="bg-secondary text-primary rounded-full p-2">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-primary">{title}</h3>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
      </div>
      <span className="text-xl text-primary">&rarr;</span> </motion.div>
  );
}
