"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import bgImage from "../../../../public/img 5.jpg";

export default function Hero() {
	return (
		<section
			id="home"
			className="relative w-full min-h-[90vh] flex items-center px-6 md:px-20 bg-gradient-to-br from-white to-gray-100"
		>
			<div className="grid md:grid-cols-2 gap-10 items-center w-full max-w-7xl mx-auto">

				{/* ✅ LEFT: Modern Text Section */}
				<div className="animate-fadeIn">
					<h1 className="text-[36px] md:text-[78px] font-light leading-[1.1] tracking-tight text-gray-900">
						<span className="text-[#1e5483]">Indirect</span> <br />
						<span className="font-extrabold text-[#313851]">Taxation</span> <br />
						<span className="text-[#1e5483]">Consultants</span>
					</h1>

					<p className="mt-6 text-[18px] text-gray-600 max-w-xl leading-[1.8] tracking-wide">
						GST, ITR Filing, Company Registration, Accounting & Compliance Solutions —
						delivered professionally, accurately, and on time with complete confidentiality.
					</p>

					<a href="#contact">
						<Button
							size="lg"
							className="mt-8 bg-primary hover:bg-gray-600 cursor-pointer text-white rounded-lg px-8 py-6"
						>
							Book Consultation <ArrowRight className="ml-2 h-5 w-5" />
						</Button>
					</a>
				</div>

				{/* ✅ RIGHT: Modern Card Image + Border Accent */}
				<div className="relative w-full h-[450px]">

					{/* ✅ Main Image Card */}
					<div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-transform hover:scale-[1.02]">
						<Image
							src={bgImage}
							alt="Tax Consultant"
							fill
							className="object-cover"
							priority
						/>
					</div>

					{/* ✅ Decorative Border (Bottom & Right Side) */}
					<div className="absolute bottom-[-50px] right-[-50px] w-full h-full rounded-2xl border-4 border-[#1e5483] opacity-30"></div>

				</div>
			</div>
		</section>
	);
}
