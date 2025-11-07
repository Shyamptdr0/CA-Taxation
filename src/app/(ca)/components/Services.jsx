"use client";
import {useState} from "react";
import {ChevronRight, CheckCircle} from "lucide-react";
import {motion, AnimatePresence} from "framer-motion";

export default function Services() {
	const serviceList = [
		{
			title: "GST Registration & Compliance",
			desc: "Complete GST registration, monthly/quarterly filing, and ongoing compliance support.",
			points: [
				"New GST Registration",
				"Monthly/Quarterly Returns",
				"Input Tax Credit Management",
				"GST Audit Support",
			],
			image: "https://images.unsplash.com/photo-1521790797524-b2497295b8a0?w=800",
		},
		{
			title: "Customs & Excise Services",
			desc: "Expert advisory for import-export businesses including customs duty and documentation.",
			points: [
				"Customs Classification",
				"Duty Drawback Claims",
				"EPCG License Support",
				"Import/Export Documentation",
			],
			image: "https://images.unsplash.com/photo-1581091870627-3e09eb5041d0?w=800",
		},
		{
			title: "Tax Planning & Advisory",
			desc: "Strategic advisory to minimize tax burden and maintain regulatory compliance.",
			points: [
				"Tax Structure Optimization",
				"Compliance Calendar",
				"Risk Assessment",
				"Regulatory Updates",
			],
			image: "https://images.unsplash.com/photo-1554224155-3a58919009b6?w=800",
		},
		{
			title: "Litigation & Representation",
			desc: "Professional representation before tax authorities to handle disputes and notices.",
			points: [
				"Appeal Drafting",
				"Authority Representation",
				"Settlement Negotiations",
				"Tribunal Proceedings",
			],
			image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",
		},
	];

	const industries = [
		"Manufacturing & Traders",
		"Import–Export Businesses",
		"IT & Software Companies",
		"Retail & Wholesale",
		"Hospitals & Healthcare",
		"Transportation & Logistics",
		"Real Estate & Construction",
		"Freelancers & Professionals",
	];

	const [active, setActive] = useState(0);

	return (
		<>
			{/* ✅ MAIN SERVICES SECTION */}
			<section
				id="services"
				className="relative w-full py-20 sm:py-10 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
			>
				{/* ✅ Modern floating blur shapes */}
				<div
					className="absolute -top-20 right-0 w-[260px] h-[260px] bg-blue-200/30 rounded-full blur-3xl"></div>
				<div
					className="absolute bottom-10 left-0 w-[210px] h-[210px] bg-blue-100/30 rounded-full blur-[100px]"></div>

				<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 relative z-10">

					{/* ✅ Title */}
					<div className="text-center">
						<h2 className="text-[30px] sm:text-[36px] md:text-[48px] font-light text-gray-900">
							Our <span className="font-extrabold">Specialized Services</span>
						</h2>
						<p className="text-gray-600 mt-3 text-[15px] sm:text-[18px] max-w-2xl mx-auto leading-[1.7]">
							Tap a service to explore details tailored for your business.
						</p>
					</div>

					{/* ✅ SERVICE SELECT + DETAILS */}
					<div className="grid md:grid-cols-3 gap-6 sm:gap-10 mt-12 sm:mt-16">

						{/* ✅ LEFT MENU — becomes horizontal cards on mobile */}
						{/* ✅ LEFT MENU — modern card highlight animation */}
						<div className="flex md:block gap-3 overflow-x-auto scrollbar-hide md:space-y-3 md:pr-6 py-1">
							{serviceList.map((srv, index) => {
								const isActive = active === index;

								return (
									<motion.div
										key={index}
										onClick={() => setActive(index)}
										className={`relative cursor-pointer min-w-[230px] md:w-full p-4 flex justify-between items-center rounded-2xl border transition-all
					${isActive
											? "bg-[#1e5483] border-[#1e5483] text-white shadow-xl scale-[1.03]"
											: "border-gray-200 hover:bg-gray-100"
										}`}
										whileTap={{scale: 0.97}}
									>

										{/* ✅ Animated left border highlight on desktop */}
										{isActive && (
											<motion.div
												layoutId="activeBorder"
												className="hidden md:block absolute left-0 top-0 h-full w-[4px] rounded-l-2xl bg-white"
											/>
										)}

										{/* ✅ Animated bottom indicator bar on mobile */}
										{isActive && (
											<motion.div
												layoutId="activeMobileBar"
												className="md:hidden absolute bottom-0 left-0 h-[3px] w-full bg-white rounded-b-xl"
											/>
										)}

										<span className="text-[15px] sm:text-[16px] font-medium">
					{srv.title}
				</span>

										{/* ✅ Modern arrow animation */}
										<motion.div
											initial={{opacity: 0, x: -5}}
											animate={{opacity: isActive ? 1 : 0, x: isActive ? 0 : -5}}
											transition={{duration: 0.25}}
										>
											<ChevronRight size={18}/>
										</motion.div>
									</motion.div>
								);
							})}
						</div>


						{/* ✅ RIGHT DETAILS — animated panel */}
						<div className="md:col-span-2 bg-white border border-gray-200 rounded-3xl shadow-lg p-6 sm:p-8">
							<AnimatePresence mode="wait">
								<motion.div
									key={active}
									initial={{opacity: 0, y: 30}}
									animate={{opacity: 1, y: 0}}
									exit={{opacity: 0, y: -30}}
									transition={{duration: 0.35}}
								>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">

										{/* ✅ Text side */}
										<div>
											<h3 className="text-[24px] sm:text-[30px] font-semibold text-gray-900">
												{serviceList[active].title}
											</h3>

											<p className="mt-2 sm:mt-3 text-gray-600 text-[15px] sm:text-[17px] leading-[1.7]">
												{serviceList[active].desc}
											</p>

											<ul className="mt-4 space-y-2">
												{serviceList[active].points.map((pt, i) => (
													<li
														key={i}
														className="flex items-center gap-2 text-gray-700 text-[14px] sm:text-[16px]"
													>
														<CheckCircle size={18} className="text-green-600"/>
														{pt}
													</li>
												))}
											</ul>
										</div>

										{/* ✅ Image */}
										<div
											className="w-full h-[220px] sm:h-[270px] rounded-2xl overflow-hidden shadow-md">
											<img
												src={serviceList[active].image}
												className="w-full h-full object-cover transition-transform hover:scale-[1.03]"
											/>
										</div>
									</div>
								</motion.div>
							</AnimatePresence>
						</div>
					</div>

					{/* ✅ CTA */}
					<div className="text-center mt-14">
						<a
							href="#contact"
							className="inline-block bg-[#1e5483] hover:bg-[#153b5b] text-white px-7 sm:px-10 py-3 sm:py-4 rounded-full text-[16px] sm:text-lg shadow-lg transition-transform hover:scale-[1.03]"
						>
							Discuss Your Requirements →
						</a>
					</div>
				</div>
			</section>

			{/* ✅ INDUSTRIES SECTION */}
			<section className="py-16 bg-white" id="industries">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 text-center">

					<h2 className="text-[30px] sm:text-[36px] md:text-[44px] font-light text-gray-900">
						Industries <span className="font-extrabold">We Serve</span>
					</h2>
					<p className="text-gray-600 mt-3 text-[15px] sm:text-[18px] max-w-2xl mx-auto leading-[1.7]">
						Providing tax & compliance solutions to businesses of every scale.
					</p>

					<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 mt-10">
						{industries.map((item, index) => (
							<div
								key={index}
								className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-transform hover:-translate-y-1"
							>
								<p className="text-gray-800 font-medium text-[14px] sm:text-[17px]">{item}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
