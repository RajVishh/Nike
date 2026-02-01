import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Anton } from "next/font/google";

const anton = Anton({ weight: "400" });

const gradient = {
  red: "from-[#5A0619] to-[#C00D35]",
  black: "from-[#B30118] to-[#000000]",
  navyblue: "from-[#232940] to-[#000000]",
  blue: "from-[#02ABCE] to-[#000000]",
} as const;

type VariantKey = keyof typeof gradient;

type Variant = {
  key: VariantKey;
  label: string;
  image: string;
  textColor: string;
};

export const ShoeShowcase = ({ variant }: { variant: Variant }) => {
  console.log(variant.label)
  console.log(variant.key)
  
  return (
    <div className="w-full h-full text-center flex flex-col justify-center items-center">
      <motion.h1
        key={variant.textColor}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, color: variant.textColor }}
        transition={{ duration: 0.4 }}
        className="absolute text-[14rem] font-extrabold tracking-tight"
      >
        <div
          className={`text-[250px] text-transparent bg-clip-text bg-gradient-to-b ${
            gradient[variant.key]
          }`}
        >
          <p className={anton.className}>{variant.label}</p>
        </div>
      </motion.h1>

      <div className="relative w-[700px] h-[400px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={variant.image}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="relative z-10 mt-50"
          >
            <Image
              src={variant.image}
              alt="shoe"
              width={700}
              height={400}
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
