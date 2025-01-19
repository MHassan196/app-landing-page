// //DESKTOP | LAPTOP | TABLET
// import React from "react";
// import spacings from "../../theme/spacings";
// import { useTheme } from "../../providers/theme-provider";
// import { useTranslation } from "react-i18next";
// import { assetIcons } from "../../constants/assets";
// import { fontSizes } from "../../theme/font-sizes";
// import { Link } from "react-router-dom";
// import { urls } from "../../constants/urls";
// import useWindowSize from "../../hooks/use-window-size";

// const FooterLarge = () => {
//   const { colors } = useTheme();
//   const { t } = useTranslation();

//   const { width } = useWindowSize();

//   const isTablet = width < 1024;

//   const paddingLeftRight = isTablet
//     ? spacings.leftRightSpacingMobile
//     : spacings.leftRightSpacing;
//   const paddingTopBottom = isTablet
//     ? spacings.topBottomSpacingMobile
//     : spacings.topBottomSpacing;

//   return (
//     <div
//       style={{
//         backgroundColor: colors.heroBg,
//       }}
//     >
//       <div
//         style={{
//           padding: `${paddingTopBottom}px ${paddingLeftRight}px`,
//         }}
//         className="flex justify-between items-start gap-10 "
//       >
//         <div className="flex flex-col gap-8 ">
//           <div className="flex flex-row justify-between items-start max-w-[475px]">
//             <div>
//               <img src={assetIcons.logo} alt="" />
//             </div>

//             <div className="flex gap-3">
//               <div
//                 className="h-10 w-10 flex justify-center items-center rounded-lg"
//                 style={{
//                   backgroundColor: colors.background,
//                 }}
//               >
//                 <img
//                   src={assetIcons.facebook}
//                   alt=""
//                   className="w-3 flex-shrink-0"
//                 />
//               </div>
//               <div
//                 className="h-10 w-10 flex justify-center items-center rounded-lg"
//                 style={{
//                   backgroundColor: colors.background,
//                 }}
//               >
//                 <img
//                   src={assetIcons.twitter}
//                   alt=""
//                   className="w-5 flex-shrink-0"
//                 />
//               </div>
//               <div
//                 className="h-10 w-10 flex justify-center items-center rounded-lg"
//                 style={{
//                   backgroundColor: colors.background,
//                 }}
//               >
//                 <img
//                   src={assetIcons.instagram}
//                   alt=""
//                   className="w-5 flex-shrink-0"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="max-w-sm">
//             <p>{t("footerText")}</p>
//           </div>

//           <div className="flex flex-row sm:gap-6 gap-3 items-center ">
//             <div
//               className="flex flex-row sm:gap-5 gap-2 sm:py-2 py-[6px] sm:px-4 px-3 rounded-lg items-center"
//               style={{
//                 backgroundColor: colors.background,
//                 boxShadow: "0px 2px 4px -2px #0000001A",
//                 boxShadow: "0px 4px 6px -1px #0000001A",
//               }}
//             >
//               <div>
//                 <img
//                   src={assetIcons.appleLogo}
//                   alt=""
//                   className="xl:w-8 sm:w-6 w-5"
//                 />
//               </div>

//               <div className="flex flex-col xl:gap-1 gap-[2px]">
//                 <p
//                   style={{
//                     color: colors.download,
//                     fontSize: fontSizes.info,
//                   }}
//                 >
//                   {t("download")}
//                 </p>
//                 <h3
//                   style={{
//                     color: colors.appleGoogle,
//                     fontSize: fontSizes.heading2,
//                   }}
//                   className="font-semibold"
//                 >
//                   {t("appleStore")}
//                 </h3>
//               </div>
//             </div>

//             <div
//               className="flex flex-row sm:gap-5 gap-3 sm:py-2 py-[6px] sm:px-4 px-3 rounded-lg items-center"
//               style={{
//                 backgroundColor: colors.background,
//                 boxShadow: "0px 2px 4px -2px #0000001A",
//                 boxShadow: "0px 4px 6px -1px #0000001A",
//               }}
//             >
//               <div>
//                 <img
//                   src={assetIcons.googlePlayLogo}
//                   alt=""
//                   className="xl:w-8 sm:w-6 w-5"
//                 />
//               </div>

//               <div className="flex flex-col xl:gap-1 gap-[2px]">
//                 <p
//                   style={{
//                     color: colors.download,
//                     fontSize: fontSizes.info,
//                   }}
//                 >
//                   {t("download")}
//                 </p>
//                 <h3
//                   style={{
//                     color: colors.appleGoogle,
//                     fontSize: fontSizes.heading2,
//                   }}
//                   className="font-semibold"
//                 >
//                   {t("playStore")}
//                 </h3>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex gap-3 justify-between items-start">
//           <div className="flex flex-col gap-6">
//             <h3
//               className="font-bold"
//               style={{
//                 fontSize: fontSizes.heading2,
//               }}
//             >
//               About
//             </h3>
//             <ul className="flex flex-col gap-4">
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 About Us
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 Features
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 FAQ
//               </li>
//             </ul>
//           </div>
//           <div className="flex flex-col gap-6">
//             <h3
//               className="font-bold"
//               style={{
//                 fontSize: fontSizes.heading2,
//               }}
//             >
//               Company
//             </h3>
//             <ul className="flex flex-col gap-4">
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 Our Team
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 Partner Program
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 Careers
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 Blog
//               </li>
//             </ul>
//           </div>
//           <div className="flex flex-col gap-6">
//             <h3
//               className="font-bold"
//               style={{
//                 fontSize: fontSizes.heading2,
//               }}
//             >
//               Contact Us
//             </h3>
//             <ul className="flex flex-col gap-4">
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 4140 Parker Rd Allentown
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 New Mexico 31143
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 (480)555-0103
//               </li>
//               <li
//                 style={{
//                   fontSize: fontSizes.body,
//                 }}
//                 className="cursor-pointer"
//               >
//                 support@finfast.com
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//       <div className="px-6 py-4">
//         <p className="text-center">
//           {t("copyRightLine")}{" "}
//           <Link to={urls.dijinx} className="underline">
//             {t("poweredBy")}
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default FooterLarge;

// import React from "react";
// import spacings from "../../theme/spacings";
// import { useTheme } from "../../providers/theme-provider";
// import { useTranslation } from "react-i18next";
// import { assetIcons } from "../../constants/assets";
// import { fontSizes } from "../../theme/font-sizes";
// import { Link } from "react-router-dom";
// import { urls } from "../../constants/urls";
// import useWindowSize from "../../hooks/use-window-size";

// const FooterLarge = () => {
//   const { colors } = useTheme();
//   const { t } = useTranslation();

//   const { width } = useWindowSize();

//   const isTablet = width < 1024;

//   const paddingLeftRight = isTablet
//     ? spacings.leftRightSpacingMobile
//     : spacings.leftRightSpacing;
//   const paddingTopBottom = isTablet
//     ? spacings.topBottomSpacingMobile
//     : spacings.topBottomSpacing;

//   return (
//     <div style={{ backgroundColor: colors.heroBg }}>
//       <div
//         style={{ padding: `${paddingTopBottom}px ${paddingLeftRight}px` }}
//         className="flex flex-col lg:flex-row justify-between items-start gap-8 sm:gap-10 lg:gap-10"
//       >
//         <div className="flex flex-col gap-6 lg:gap-8 w-full">
//           <div className="flex flex-row justify-between items-start lg:max-w-[475px] gap-4 lg:gap-0">
//             <div>
//               <img src={assetIcons.logo} alt="" />
//             </div>
//             <div className="flex gap-3">
//               {[
//                 assetIcons.facebook,
//                 assetIcons.twitter,
//                 assetIcons.instagram,
//               ].map((icon, index) => (
//                 <div
//                   key={index}
//                   className="h-10 w-10 flex justify-center items-center rounded-lg"
//                   style={{ backgroundColor: colors.background }}
//                 >
//                   <img src={icon} alt="" className="flex-shrink-0" />
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="lg:max-w-sm text-sm lg:text-base">
//             <p>{t("footerText")}</p>
//           </div>

//           <div className="flex flex-row gap-4 sm:gap-6 items-center">
//             {[
//               { img: assetIcons.appleLogo, text: "appleStore" },
//               { img: assetIcons.googlePlayLogo, text: "playStore" },
//             ].map((store, index) => (
//               <div
//                 key={index}
//                 className="flex flex-row gap-2 sm:gap-4 py-2 sm:py-3 px-3 sm:px-3 items-center rounded-lg"
//                 style={{
//                   backgroundColor: colors.background,
//                   boxShadow:
//                     "0px 2px 4px -2px #0000001A, 0px 4px 6px -1px #0000001A",
//                 }}
//               >
//                 <img src={store.img} alt="" className="w-5 sm:w-6 xl:w-8" />
//                 <div className="flex flex-col gap-1">
//                   <p
//                     className="text-xs sm:text-sm"
//                     style={{ color: colors.download }}
//                   >
//                     {t("download")}
//                   </p>
//                   <h3
//                     className="text-sm sm:text-base font-semibold"
//                     style={{ color: colors.appleGoogle }}
//                   >
//                     {t(store.text)}
//                   </h3>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="flex flex-col sm:flex-row justify-between w-full gap-6 lg:gap-10">
//           {[
//             { title: "About", links: ["About Us", "Features", "FAQ"] },
//             {
//               title: "Company",
//               links: ["Our Team", "Partner Program", "Careers", "Blog"],
//             },
//             {
//               title: "Contact Us",
//               links: [
//                 "4140 Parker Rd Allentown",
//                 "New Mexico 31143",
//                 "(480)555-0103",
//                 "support@finfast.com",
//               ],
//             },
//           ].map((section, index) => (
//             <div key={index} className="flex flex-col gap-6">
//               <h3
//                 className="font-bold text-sm sm:text-base lg:text-lg"
//                 style={{ fontSize: fontSizes.heading2 }}
//               >
//                 {section.title}
//               </h3>
//               <ul className="flex flex-col gap-2 sm:gap-4">
//                 {section.links.map((link, idx) => (
//                   <li
//                     key={idx}
//                     className="text-xs sm:text-sm lg:text-base cursor-pointer"
//                     style={{ fontSize: fontSizes.body }}
//                   >
//                     {link}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="px-6 py-4">
//         <p className="text-center text-xs sm:text-sm lg:text-base">
//           {t("copyRightLine")}{" "}
//           <Link to={urls.dijinx} className="underline">
//             {t("poweredBy")}
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default FooterLarge;

import React from "react";
import { useTheme } from "../../providers/theme-provider";
import { useTranslation } from "react-i18next";
import { assetIcons } from "../../constants/assets";
import { fontSizes } from "../../theme/font-sizes";
import { Link } from "react-router-dom";
import { socialRedirectUrls, urls } from "../../constants/urls";
import useWindowSize from "../../hooks/use-window-size";
import { motion } from "framer-motion";
import spacings from "../../theme/spacings";
import useSmoothScroll from "../../hooks/use-smooth-scroll";
import { svgColors } from "../../theme/svg-colors";
import InlineSvg from "../inline-svg/inline-svg";

const FooterLarge = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { width } = useWindowSize();
  const handleScroll = useSmoothScroll();

  const isTablet = width < 1024;

  const paddingLeftRight = isTablet
    ? spacings.leftRightSpacingMobile
    : spacings.leftRightSpacing;
  const paddingTopBottom = isTablet
    ? spacings.topBottomSpacingMobile
    : spacings.topBottomSpacing;

  return (
    <div style={{ backgroundColor: colors.heroBg }}>
      <motion.div
        style={{ padding: `${paddingTopBottom}px ${paddingLeftRight}px` }}
        className="flex flex-col lg:flex-row justify-between items-start gap-8 sm:gap-10 lg:gap-10"
        initial={{ opacity: 0, y: 20 }} // Initial state for footer
        whileInView={{ opacity: 1, y: 0 }} // Animate to visible when in view
        transition={{ duration: 0.5, ease: "easeInOut" }} // Transition settings
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Logo & Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} // Initial state for first column
          whileInView={{ opacity: 1, y: 0 }} // Animate to visible when in view
          transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }} // Delay for staggered effect
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-6 lg:gap-8 w-full"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-row justify-between items-start lg:max-w-[475px] gap-4 lg:gap-0"
          >
            <div>
              {/* <img
                src={assetIcons.logo}
                alt=""
                className="cursor-pointer"
                onClick={() => handleScroll("home")}
              /> */}
              <div onClick={() => handleScroll("home")}>
                <InlineSvg
                  url={assetIcons.logo}
                  color={svgColors.mainColor}
                  className="cursor-pointer"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Link to={socialRedirectUrls.facebook}>
                <motion.div
                  className="h-10 w-10 flex justify-center items-center rounded-lg cursor-pointer"
                  style={{ backgroundColor: colors.background }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, duration: 0.3 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* <img
                    src={assetIcons.facebook}
                    alt=""
                    className="f"
                  /> */}
                  <InlineSvg
                    url={assetIcons.facebook}
                    color={svgColors.appleLogo}
                    className="flex-shrink-0"
                  />
                </motion.div>
              </Link>
              <Link to={socialRedirectUrls.twitter}>
                <motion.div
                  className="h-10 w-10 flex justify-center items-center rounded-lg cursor-pointer"
                  style={{ backgroundColor: colors.background }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, duration: 0.3 }}
                  transition={{ duration: 0.5 }}
                >
                  <InlineSvg
                    url={assetIcons.twitter}
                    color={svgColors.appleLogo}
                    className="flex-shrink-0"
                  />
                </motion.div>
              </Link>
              <Link to={socialRedirectUrls.instagram}>
                <motion.div
                  className="h-10 w-10 flex justify-center items-center rounded-lg cursor-pointer"
                  style={{ backgroundColor: colors.background }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, duration: 0.3 }}
                  transition={{ duration: 0.5 }}
                >
                  <InlineSvg
                    url={assetIcons.instagram}
                    color={svgColors.appleLogo}
                    className="flex-shrink-0"
                  />
                </motion.div>
              </Link>
            </div>
          </motion.div>

          {/* Footer Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="lg:max-w-sm text-sm lg:text-base"
          >
            <p>{t("footerText")}</p>
          </motion.div>

          {/* Download Buttons */}
          <div className="flex flex-row sm:gap-6 gap-3 items-center ">
            <motion.div
              className="flex flex-row gap-2 sm:gap-4 py-2 sm:py-3 px-3 sm:px-3 items-center rounded-lg"
              style={{
                backgroundColor: colors.appBox,
                boxShadow: "0px 2px 4px -2px #0000001A",
                boxShadow: "0px 4px 6px -1px #0000001A",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 8px 12px rgba(0, 0, 0, 0.2)",
                transition: { duration: 0.3 },
              }}
            >
              <div>
                {/* <img
                  src={assetIcons.appleLogo}
                  alt=""
                  className="xl:w-8 sm:w-6 w-5"
                /> */}
                <span className="xl:w-8 sm:w-6 w-5">
                  <InlineSvg
                    url={assetIcons.appleLogo}
                    color={svgColors.appleLogo}
                    className=""
                  />
                </span>
              </div>

              <div className="flex flex-col xl:gap-1 gap-[2px]">
                <p
                  style={{
                    color: colors.download,
                    fontSize: fontSizes.info,
                  }}
                >
                  {t("download")}
                </p>
                <motion.h3
                  style={{
                    color: colors.appleGoogle,
                    fontSize: fontSizes.heading3,
                  }}
                  className="font-semibold"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {t("appleStore")}
                </motion.h3>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-row gap-2 sm:gap-4 py-2 sm:py-3 px-3 sm:px-3 items-center rounded-lg"
              style={{
                backgroundColor: colors.appBox,
                boxShadow: "0px 2px 4px -2px #0000001A",
                boxShadow: "0px 4px 6px -1px #0000001A",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 8px 12px rgba(0, 0, 0, 0.2)",
                transition: { duration: 0.3 },
              }}
            >
              <div>
                <img
                  src={assetIcons.googlePlayLogo}
                  alt=""
                  className="xl:w-7 sm:w-6 w-5"
                />
              </div>

              <div className="flex flex-col xl:gap-1 gap-[2px]">
                <p
                  style={{
                    color: colors.download,
                    fontSize: fontSizes.info,
                  }}
                >
                  {t("download")}
                </p>
                <motion.h3
                  style={{
                    color: colors.appleGoogle,
                    fontSize: fontSizes.heading3,
                  }}
                  className="font-semibold"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {t("playStore")}
                </motion.h3>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer Sections: About, Company, Contact Us */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }} // Initial state for first column
          whileInView={{ opacity: 1, y: 0 }} // Animate to visible when in view
          transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }} // Delay for staggered effect
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col sm:flex-row justify-between w-full gap-6 lg:gap-10"
        >
          {[
            {
              title: t("aboutFooter"),
              links: [
                { title: t("aboutUsF"), href: "about" },
                { title: t("featuresF"), href: "features" },
                { title: t("faqF"), href: "faq" },
              ],
            },
            {
              title: t("company"),
              links: [
                { title: t("ourTeam"), href: urls.dijinx },
                { title: t("partnerProgram"), href: urls.dijinx },
                { title: t("careers"), href: urls.dijinx },
                { title: t("blog"), href: urls.dijinx },
              ],
            },
            {
              title: t("contactUs"),
              links: [
                { title: t("address"), href: urls.dijinx },
                { title: t("location"), href: urls.dijinx },
                { title: t("phone"), href: urls.dijinx },
                { title: t("email"), href: urls.dijinx },
              ],
            },
          ].map((section, index) => (
            <motion.div
              key={index}
              className="flex flex-col gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 + index * 0.2, duration: 0.5 }}
            >
              <h3
                className="font-bold text-sm sm:text-base lg:text-lg"
                style={{ fontSize: fontSizes.heading2 }}
              >
                {t(section.title)}
              </h3>
              <ul className="flex flex-col gap-2 sm:gap-4">
                {section.links.map((link, idx) => (
                  <motion.li
                    key={idx}
                    className="text-xs sm:text-sm lg:text-base cursor-pointer"
                    style={{ fontSize: fontSizes.body }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.05, delay: 0, duration: 0.5 }}
                    // transition={{ delay: 1.6 + idx * 0.2, duration: 0.5 }}
                    onClick={() => handleScroll(link.href)}
                  >
                    {t(link.title)}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div> */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col sm:flex-row justify-between w-full gap-6 lg:gap-10"
        >
          {[
            {
              title: t("aboutFooter"),
              scrollLinks: [
                { title: t("aboutUsF"), href: "about" },
                { title: t("featuresF"), href: "features" },
                { title: t("faqF"), href: "faq" },
              ],
            },
            {
              title: t("company"),
              externalLinks: [
                { title: t("ourTeam"), href: urls.dijinx },
                { title: t("partnerProgram"), href: urls.dijinx },
                { title: t("careers"), href: urls.dijinx },
                { title: t("blog"), href: urls.dijinx },
              ],
            },
            {
              title: t("contactUs"),
              externalLinks: [
                { title: t("address"), href: urls.dijinx },
                { title: t("location"), href: urls.dijinx },
                { title: t("phone"), href: urls.dijinx },
                { title: t("email"), href: urls.dijinx },
              ],
            },
          ].map((section, index) => (
            <motion.div
              key={index}
              className="flex flex-col gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 + index * 0.2, duration: 0.5 }}
            >
              <h3
                className="font-bold text-sm sm:text-base lg:text-lg"
                style={{ fontSize: fontSizes.heading2 }}
              >
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2 sm:gap-4">
                {/* Links that use handleScroll */}
                {section.scrollLinks &&
                  section.scrollLinks.map((link, idx) => (
                    <motion.li
                      key={idx}
                      className="text-xs sm:text-sm lg:text-base cursor-pointer"
                      style={{ fontSize: fontSizes.body }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => handleScroll(link.href)}
                    >
                      {link.title}
                    </motion.li>
                  ))}

                {/* Links that use <Link> */}
                {section.externalLinks &&
                  section.externalLinks.map((link, idx) => (
                    <motion.li
                      key={idx}
                      className="text-xs sm:text-sm lg:text-base"
                      style={{ fontSize: fontSizes.body }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Link to={link.href}>{link.title}</Link>
                    </motion.li>
                  ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Footer Copyright */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} // Initial state for first column
        whileInView={{ opacity: 1, y: 0 }} // Animate to visible when in view
        transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }} // Delay for staggered effect
        viewport={{ once: true, amount: 0.3 }}
        className="px-6 py-4"
      >
        <p className="text-center text-xs sm:text-sm lg:text-base">
          {t("copyRightLine")}{" "}
          <Link to={urls.dijinx} className="underline">
            {t("poweredBy")}
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default FooterLarge;
