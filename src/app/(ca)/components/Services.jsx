"use client";
import { useState } from "react";
import { ChevronRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
			image:
				"https://images.unsplash.com/photo-1521790797524-b2497295b8a0?w=800",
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
			image:
				"https://images.unsplash.com/photo-1581091870627-3e09eb5041d0?w=800",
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
			image:
				"https://images.unsplash.com/photo-1554224155-3a58919009b6?w=800",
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
			image:
				"https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",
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
			{/* ✅ MAIN SERVICES SELECT SECTION */}
			<section
				id="services"
				className="relative w-full py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
			>
				{/* ✅ Soft background shapes */}
				<div className="absolute -top-24 -right-32 w-[380px] h-[380px] bg-blue-100 rounded-full blur-3xl opacity-20"></div>
				<div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-50 rounded-full blur-[110px] opacity-20"></div>

				<div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">

					{/* Title */}
					<h2 className="text-[34px] md:text-[48px] font-light text-gray-900 text-center">
						Our <span className="font-extrabold">Specialized Services</span>
					</h2>
					<p className="text-gray-600 mt-3 text-[18px] max-w-2xl mx-auto text-center leading-[1.8]">
						Click a service to explore details tailored for your business.
					</p>

					{/* ✅ 3-Column Layout */}
					<div className="grid md:grid-cols-3 gap-10 mt-16">

						{/* ✅ LEFT LIST MENU */}
						<div className="space-y-3 md:pr-6">
							{serviceList.map((srv, index) => (
								<div
									key={index}
									onClick={() => setActive(index)}
									className={`cursor-pointer p-4 rounded-xl border transition flex justify-between items-center
                    ${active === index
										? "bg-[#1e5483] border-[#1e5483] text-white shadow-lg"
										: "border-gray-200 hover:bg-gray-100"}`}
								>
									<span className="text-[16px] font-medium">{srv.title}</span>
									<ChevronRight size={18} className={`${active === index ? "opacity-100" : "opacity-0"}`} />
								</div>
							))}
						</div>

						{/* ✅ RIGHT DETAILS PANEL */}
						<div className="md:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-md p-8">
							<AnimatePresence mode="wait">
								<motion.div
									key={active}
									initial={{ opacity: 0, y: 40 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -40 }}
									transition={{ duration: 0.35 }}
								>
									<div className="grid md:grid-cols-2 gap-8 items-center">

										{/* ✅ Left: Text */}
										<div>
											<h3 className="text-[30px] font-semibold text-gray-900">
												{serviceList[active].title}
											</h3>

											<p className="mt-3 text-gray-600 text-[17px] leading-[1.8]">
												{serviceList[active].desc}
											</p>

											<ul className="mt-4 space-y-2">
												{serviceList[active].points.map((pt, i) => (
													<li
														key={i}
														className="flex items-center gap-2 text-gray-700 text-[16px]"
													>
														<CheckCircle size={18} className="text-green-600" />
														{pt}
													</li>
												))}
											</ul>
										</div>

										{/* ✅ Right: Image */}
										<div className="w-full h-[260px] rounded-xl overflow-hidden shadow-md">
											<img
												src={serviceList[active].image}
												className="w-full h-full object-cover"
											/>
										</div>

									</div>
								</motion.div>
							</AnimatePresence>
						</div>
					</div>

					{/* ✅ CTA */}
					<div className="text-center mt-16">
						<a
							href="#contact"
							className="inline-block bg-[#1e5483] hover:bg-[#C2cbd3] hover:text-black text-white px-8 py-4 rounded-full text-lg shadow-md transition"
						>
							Discuss Your Requirements →
						</a>
					</div>
				</div>
			</section>

			{/* ✅ INDUSTRIES SECTION — restored */}
			<section className="py-10 bg-white" id="industries">
				<div className="max-w-7xl mx-auto px-6 md:px-16">

					<div className="text-center mb-14">
						<h2 className="text-[34px] md:text-[44px] font-light text-gray-900">
							Industries <span className="font-extrabold">We Serve</span>
						</h2>
						<p className="text-gray-600 mt-3 text-[18px] max-w-2xl mx-auto leading-[1.8]">
							Providing tax & compliance solutions to businesses of every scale.
						</p>
					</div>

					<div className="grid md:grid-cols-4 gap-6 text-center">
						{industries.map((item, index) => (
							<div
								key={index}
								className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
							>
								<p className="text-gray-800 font-medium text-[17px]">{item}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
