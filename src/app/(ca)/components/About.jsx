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
			desc: "From registration to return filing, audits, representation & dispute resolution — all under one roof.",
			icon: FileCheck,
		},
		{
			title: "Accurate & Timely Filing",
			desc: "Avoid penalties, notices, and delays with accurate filing and dedicated follow-up support.",
			icon: Clock,
		},
		{
			title: "Business-Focused Advisory",
			desc: "We provide strategic guidance that reduces tax liability and improves regulatory safety.",
			icon: Briefcase,
		},
	];

	return (
		<>
			{/* ✅ FIRST ABOUT SECTION */}
			<section
				id="about"
				className="w-full py-20 sm:py-24 bg-gradient-to-b from-white to-gray-100 relative overflow-hidden"
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16">

					<div className="border-t-2 border-gray-300 mb-5"></div>
					{/* ✅ Heading */}
					<div className="text-center mb-12">
						<h2 className="text-[28px] sm:text-[32px] md:text-[48px] font-light tracking-tight text-gray-900">
							About <span className="font-extrabold">Our Firm</span>
						</h2>
						<p className="text-gray-600 max-w-2xl mx-auto mt-3 text-[15px] sm:text-[17px] leading-[1.7]">
							Trusted Indirect Taxation Consultants serving individuals, startups,
							and businesses with complete compliance.
						</p>
					</div>

					{/* ✅ Two-column responsive */}
					<div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

						{/* ✅ Left text */}
						<div>
							<p className="text-gray-700 text-[16px] sm:text-[18px] leading-[1.8] tracking-wide">
								Sudhesh Bordia & Company is a professional consulting firm based in
								Indore, Madhya Pradesh, specializing in GST Filing, ITR Filing,
								Company Registration, Accounting & Business Compliance.
							</p>

							<p className="text-gray-700 text-[16px] sm:text-[18px] leading-[1.8] tracking-wide mt-4">
								Our mission: provide transparent, accurate, and timely consultancy
								services that keep businesses compliant and stress-free.
							</p>
						</div>

						{/* ✅ Stats Cards */}
						<div className="grid grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-5">
							{[
								["25+", "Years of Combined Experience"],
								["5000+", "GST & ITR Filings Completed"],
								["100%", "Data Confidentiality Assurance"],
								["24×7", "Support & Assistance"],
							].map(([count, label], i) => (
								<div
									key={i}
									className="bg-white shadow-sm rounded-xl p-5 sm:p-6 border border-gray-200 hover:shadow-md transition text-center"
								>
									<h3 className="text-[28px] sm:text-[32px] font-extrabold text-[#1e5483]">{count}</h3>
									<p className="text-gray-600 text-[14px] sm:text-[15px] mt-1 leading-tight">
										{label}
									</p>
								</div>
							))}
						</div>
					</div>

					{/* ✅ Mobile-safe background blur */}
					<div className="absolute -z-10 right-5 sm:right-10 top-40 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] rounded-full bg-blue-100 blur-3xl opacity-20"></div>
				</div>
			</section>

			{/* ✅ WHY TRUST US SECTION */}
			<section className="py-20 sm:py-24 bg-gradient-to-r from-white to-gray-50" id="more">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16">

					{/* Title */}
					<div className="text-center mb-12">
						<h2 className="text-[28px] sm:text-[34px] md:text-[44px] font-light text-gray-900">
							Why <span className="font-extrabold">Businesses Trust Us</span>
						</h2>
						<p className="mt-3 text-gray-600 text-[16px] sm:text-[18px] max-w-2xl mx-auto leading-[1.8]">
							We help businesses stay legally compliant, financially secure, and audit-ready.
						</p>
					</div>

					{/* ✅ Responsive Cards */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
						{highlights.map((item, i) => {
							const IconComponent = item.icon;
							return (
								<div
									key={i}
									className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center transition-all hover:shadow-xl hover:-translate-y-1"
								>
									<div className="flex justify-center mb-3">
										<IconComponent size={38} className="text-[#1e5483]" />
									</div>
									<h3 className="text-lg sm:text-xl font-semibold text-gray-800">
										{item.title}
									</h3>
									<p className="text-gray-600 mt-2 text-[14px] sm:text-[15px] leading-[1.7]">
										{item.desc}
									</p>
								</div>
							);
						})}
					</div>

					{/* ✅ CTA */}
					<div className="text-center mt-12 sm:mt-14">
						<a
							href="#contact"
							className="inline-block bg-[#1e5483] hover:bg-[#153b5b] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-md text-[16px] sm:text-lg shadow-md"
						>
							Schedule a Consultation →
						</a>
					</div>
				</div>
			</section>
		</>
	);
}
