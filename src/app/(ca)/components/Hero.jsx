"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import bgImage from "../../../../public/img 5.jpg";

export default function Hero() {
	return (
		<section
			id="home"
			className="relative w-full min-h-[90vh] flex items-center px-4 md:px-20 pt-24 md:pt-10 bg-gradient-to-br from-white to-gray-100"
		>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center w-full max-w-7xl mx-auto">

				{/* ✅ LEFT: Text Section */}
				<div className="text-center md:text-left animate-fadeIn">
					<h1 className="text-[32px] sm:text-[40px] md:text-[65px] lg:text-[78px] font-light leading-[1.15] tracking-tight text-gray-900">
						<span className="text-[#1e5483]">Indirect</span> <br className="hidden md:block" />
						<span className="font-extrabold text-[#313851]">Taxation</span> <br className="hidden md:block" />
						<span className="text-[#1e5483]">Consultants</span>
					</h1>

					<p className="mt-5 text-[16px] sm:text-[18px] text-gray-600 max-w-xl mx-auto md:mx-0 leading-[1.8]">
						GST, ITR Filing, Company Registration, Accounting & Compliance Solutions —
						delivered professionally, accurately, and on time with complete confidentiality.
					</p>

					<div className="flex justify-center md:justify-start">
						<a href="#contact">
							<Button
								size="lg"
								className="mt-8 bg-primary hover:bg-gray-600 cursor-pointer text-white rounded-lg px-8 py-6"
							>
								Book Consultation <ArrowRight className="ml-2 h-5 w-5" />
							</Button>
						</a>
					</div>
				</div>

				{/* ✅ RIGHT: Image */}
				<div className="relative w-full h-[280px] sm:h-[350px] md:h-[450px]">
					<div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-transform hover:scale-[1.02]">
						<Image
							src={bgImage}
							alt="Tax Consultant"
							fill
							className="object-cover"
							priority
						/>
					</div>

					{/* ✅ Decorative border hides on mobile */}
					<div className="hidden md:block absolute bottom-[-50px] right-[-50px] w-full h-full rounded-2xl border-4 border-[#1e5483] opacity-30"></div>
				</div>
			</div>
		</section>
	);
}
