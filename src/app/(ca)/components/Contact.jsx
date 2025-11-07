"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
	CheckCircle,
	Mail,
	Phone,
	User,
	MapPin,
	Clock,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
	const [done, setDone] = useState(false);
	const [loading, setLoading] = useState(false);  // ✅ NEW
	const [form, setForm] = useState({});

	const submit = async (e) => {
		e.preventDefault();
		setLoading(true); // ✅ Start loading

		await fetch("/api/contact", {
			method: "POST",
			body: JSON.stringify(form),
		});

		setLoading(false); // ✅ Stop loading
		setDone(true);
	};

	return (
		<section
			id="contact"
			className="relative py-20 sm:py-28 bg-gradient-to-b from-white to-gray-100 overflow-hidden"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">

				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="text-[26px] sm:text-[32px] md:text-[44px] font-light tracking-tight text-gray-900 text-center"
				>
					Let’s <span className="font-extrabold">Connect</span>
				</motion.h2>

				<motion.p
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="text-gray-600 max-w-lg mx-auto mt-3 leading-[1.8] text-center text-[14px] sm:text-[16px]"
				>
					Have questions about GST, ITR, or business compliance?
					Reach out — we respond quickly.
				</motion.p>

				<div className="grid md:grid-cols-2 gap-8 sm:gap-12 mt-12 sm:mt-16">

					{/* ✅ LEFT: Form */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.5 }}
						className="w-full"
					>
						{done ? (
							<div className="flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-10 text-center">
								<CheckCircle className="text-green-600 w-12 h-12 sm:w-14 sm:h-14" />
								<p className="text-green-700 text-lg font-semibold mt-4">
									Thank you! Your message has been sent.
								</p>
								<p className="text-gray-600 mt-1 text-sm sm:text-base">
									We will reach out to you shortly.
								</p>
							</div>
						) : (
							<form
								onSubmit={submit}
								className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-5 sm:space-y-6"
							>
								<div className="relative">
									<User className="absolute top-3 left-3 text-gray-400" />
									<Input
										placeholder="Full Name"
										className="pl-10 py-3 text-sm sm:text-base"
										onChange={(e) =>
											setForm({ ...form, name: e.target.value })
										}
									/>
								</div>

								<div className="relative">
									<Phone className="absolute top-3 left-3 text-gray-400" />
									<Input
										placeholder="Phone Number"
										className="pl-10 py-3 text-sm sm:text-base"
										onChange={(e) =>
											setForm({ ...form, phone: e.target.value })
										}
									/>
								</div>

								<div className="relative">
									<Mail className="absolute top-3 left-3 text-gray-400" />
									<Input
										placeholder="Email Address"
										className="pl-10 py-3 text-sm sm:text-base"
										onChange={(e) =>
											setForm({ ...form, email: e.target.value })
										}
									/>
								</div>

								<Textarea
									placeholder="Message"
									rows={5}
									className="p-3 text-sm sm:text-base"
									onChange={(e) =>
										setForm({ ...form, message: e.target.value })
									}
								/>

								{/* ✅ Button with loading spinner */}
								<Button
									type="submit"
									disabled={loading}
									className="w-full bg-[#1e5483] hover:bg-[#153b5b] text-white font-medium rounded-full py-4 sm:py-6 text-sm sm:text-base transition shadow-md hover:shadow-lg disabled:bg-gray-400"
								>
									{loading ? (
										<div className="flex items-center justify-center gap-2">
											<div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
											<span>Sending...</span>
										</div>
									) : (
										"Send Message →"
									)}
								</Button>
							</form>
						)}
					</motion.div>

					{/* ✅ RIGHT: Contact Info */}
					<motion.div
						initial={{ opacity: 0, x: 40 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6 }}
						className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-10 space-y-5 sm:space-y-6 text-sm sm:text-base"
					>
						<h3 className="text-[22px] sm:text-[26px] font-semibold text-gray-900">
							Contact Information
						</h3>

						<div className="flex items-center gap-3 text-gray-700">
							<MapPin className="text-blue-600 min-w-5" />
							<span>
								Indore, Madhya Pradesh<br /> (Office Address Here)
							</span>
						</div>

						<div className="flex items-center gap-3 text-gray-700">
							<Phone className="text-blue-600 min-w-5" />
							<span>+91 98765 43210</span>
						</div>

						<div className="flex items-center gap-3 text-gray-700">
							<Mail className="text-blue-600 min-w-5" />
							<span>contact@sudheshbordia.com</span>
						</div>

						<div className="flex items-center gap-3 text-gray-700">
							<Clock className="text-blue-600 min-w-5" />
							<span>Mon – Sat: 9 AM – 6 PM</span>
						</div>
					</motion.div>
				</div>
			</div>

			{/* ✅ Background decoration */}
			<div className="absolute left-0 bottom-0 w-[240px] sm:w-[350px] h-[240px] sm:h-[350px] bg-blue-100 rounded-full blur-3xl opacity-20 -z-10"></div>
			<div className="absolute right-0 top-10 w-[220px] sm:w-[300px] h-[220px] sm:h-[300px] bg-blue-50 rounded-full blur-3xl opacity-20 -z-10"></div>
		</section>
	);
}
