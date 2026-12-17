import { Amiri, Cormorant_Garamond, Jost, Tajawal } from "next/font/google";

// English fonts
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--sh-serif" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--sh-sans" });

// Arabic fonts
const serifAr = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--sh-serif-ar" });
const sansAr = Tajawal({ subsets: ["arabic"], weight: ["300", "400", "500"], variable: "--sh-sans-ar" });

// add this to the outer box so every font is ready
export const shopFonts = `${serif.variable} ${sans.variable} ${serifAr.variable} ${sansAr.variable}`;