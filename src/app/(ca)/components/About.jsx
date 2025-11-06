"use client";
import { ShieldCheck, FileCheck, Clock, Briefcase } from "lucide-react";

export default function About() {
	const highlights = [
		{
			title: "Certified Tax Professionals",
			desc: "Handled complex GST, customs, and excise matters for businesses across multiple industries.",
			icon: ShieldCheck,
		},
		{
			title: "End-to-End Compliance",
			desc: "From registration to return filing, audits, representation & dispute resolution — all handled under one roof.",
			icon: FileCheck,
		},
		{
			title: "Accurate & Timely Filing",
			desc: "Avoid penalties, notices, and compliance delays with accurate filing and dedicated follow-up support.",
			icon: Clock,
		},
		{
			title: "Business-Focused Advisory",
			desc: "We provide legal and strategic guidance that reduces tax liability and improves regulatory safety.",
			icon: Briefcase,
		},
	];

	return (
		<>
			{/* ✅ FIRST ABOUT SECTION */}
			<section
				id="about"
				className="w-full py-24 bg-gradient-to-b from-white to-gray-100"
			>
				<div className="max-w-7xl mx-auto px-6 md:px-16">

					{/* ✅ Heading */}
					<div className="text-center mb-12">
						<h2 className="text-[32px] md:text-[48px] font-light tracking-tight text-gray-900">
							About <span className="font-extrabold">Our Firm</span>
						</h2>
						<p className="text-gray-600 max-w-2xl mx-auto mt-3 text-[17px] leading-[1.8]">
							Trusted Indirect Taxation Consultants serving individuals, startups,
							and businesses with complete accuracy & compliance.
						</p>
					</div>

					{/* ✅ Two-column section */}
					<div className="grid md:grid-cols-2 gap-16 items-center">

						{/* ✅ Left Text */}
						<div>
							<p className="text-gray-700 text-[18px] leading-[1.9] tracking-wide">
								Sudhesh Bordia & Company is a professional consulting firm based in
								Indore, Madhya Pradesh, specializing in GST Filing, ITR Filing,
								Company Registration, Accounting & Business Compliance.
							</p>

							<p className="text-gray-700 text-[18px] leading-[1.9] tracking-wide mt-5">
								Our mission is simple: provide transparent, accurate, and timely
								consultancy services that help businesses stay compliant and stress-free.
							</p>
						</div>

						{/* ✅ Stats Cards */}
						<div className="grid grid-cols-2 gap-5">
							<div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200 hover:shadow-md transition">
								<h3 className="text-[32px] font-extrabold text-[#1e5483]">10+</h3>
								<p className="text-gray-600 text-[15px] leading-tight mt-1">
									Years of Combined Experience
								</p>
							</div>

							<div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200 hover:shadow-md transition">
								<h3 className="text-[32px] font-extrabold text-[#1e5483]">500+</h3>
								<p className="text-gray-600 text-[15px] leading-tight mt-1">
									GST & ITR Filings Completed
								</p>
							</div>

							<div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200 hover:shadow-md transition">
								<h3 className="text-[32px] font-extrabold text-[#1e5483]">100%</h3>
								<p className="text-gray-600 text-[15px] leading-tight mt-1">
									Data Confidentiality Assurance
								</p>
							</div>

							<div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200 hover:shadow-md transition">
								<h3 className="text-[32px] font-extrabold text-[#1e5483]">24×7</h3>
								<p className="text-gray-600 text-[15px] leading-tight mt-1">
									Support & Assistance
								</p>
							</div>
						</div>
					</div>

					{/* ✅ BG Accent */}
					<div className="absolute -z-10 right-10 top-40 w-[300px] h-[300px] rounded-full bg-blue-100 blur-3xl opacity-20"></div>

				</div>
			</section>

			{/* ✅ WHY TRUST US SECTION */}
			<section className="py-24 bg-gradient-to-r from-white to-gray-50" id="more">
				<div className="max-w-7xl mx-auto px-6 md:px-16">

					{/* Title */}
					<div className="text-center mb-14">
						<h2 className="text-[34px] md:text-[44px] font-light text-gray-900">
							Why <span className="font-extrabold">Businesses Trust Us</span>
						</h2>
						<p className="mt-3 text-gray-600 text-[18px] max-w-2xl mx-auto leading-[1.8]">
							As experienced Indirect Tax Consultants, we help businesses stay legally compliant, financially secure, and audit-ready.
						</p>
					</div>

					{/* Highlights Cards with Icons */}
					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
						{highlights.map((item, i) => {
							const IconComponent = item.icon;
							return (
								<div
									key={i}
									className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center transition-all hover:shadow-xl hover:-translate-y-1"
								>
									<div className="flex justify-center mb-3">
										<IconComponent size={40} className="text-[#1e5483]" />
									</div>

									<h3 className="text-xl font-semibold text-gray-800">
										{item.title}
									</h3>
									<p className="text-gray-600 mt-2 leading-[1.7] text-[15px]">
										{item.desc}
									</p>
								</div>
							);
						})}
					</div>

					{/* ✅ CTA */}
					<div className="text-center mt-14">
						<a
							href="#contact"
							className="inline-block bg-[#1e5483] hover:bg-[#c2cbd3] hover:text-black text-white px-8 py-4 rounded-md text-lg shadow-md"
						>
							Schedule a Consultation →
						</a>
					</div>

				</div>
			</section>
		</>
	);
}
