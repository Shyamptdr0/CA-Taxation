"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, CheckCircle } from "lucide-react";

const timeSlots = [
	"10:00 AM", "11:00 AM", "12:00 PM",
	"2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

export default function BookSchedule() {
	const [date, setDate] = useState("");
	const [slot, setSlot] = useState("");
	const [form, setForm] = useState({});
	const [done, setDone] = useState(false);

	const submit = async (e) => {
		e.preventDefault();
		await fetch("/api/book-slot", {
			method: "POST",
			body: JSON.stringify({ ...form, date, slot }),
		});
		setDone(true);
	};

	return (
		<section id="BookConsultation" className="min-h-screen py-24 bg-gradient-to-b from-white to-gray-100">
			<div className="max-w-4xl mx-auto px-6">

				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-center text-[38px] font-light text-gray-900"
				>
					Schedule a <span className="font-extrabold">Consultation</span>
				</motion.h2>

				<p className="text-center text-gray-600 mt-2 max-w-lg mx-auto">
					Select a suitable date & time, and our team will confirm your appointment.
				</p>

				<div className="mt-12 bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
					{done ? (
						<div className="text-center py-12">
							<CheckCircle className="text-green-600 w-16 h-16 mx-auto" />
							<p className="text-green-700 text-xl font-semibold mt-4">
								Booking Successful!
							</p>
							<p className="text-gray-600">
								You will receive confirmation shortly.
							</p>
						</div>
					) : (
						<form onSubmit={submit} className="space-y-6">
							<input
								type="text"
								required
								placeholder="Full Name"
								className="w-full p-3 border rounded-lg"
								onChange={(e) => setForm({ ...form, name: e.target.value })}
							/>

							<input
								type="text"
								required
								placeholder="Phone Number"
								className="w-full p-3 border rounded-lg"
								onChange={(e) => setForm({ ...form, phone: e.target.value })}
							/>

							<input
								type="email"
								required
								placeholder="Email Address"
								className="w-full p-3 border rounded-lg"
								onChange={(e) => setForm({ ...form, email: e.target.value })}
							/>

							<div className="flex items-center gap-3 border p-3 rounded-lg">
								<CalendarDays />
								<input
									type="date"
									required
									className="flex-1 outline-none"
									onChange={(e) => setDate(e.target.value)}
								/>
							</div>

							<div>
								<p className="text-gray-700 font-medium mb-2">Select Time Slot:</p>
								<div className="grid grid-cols-2 md:grid-cols-3 gap-3">
									{timeSlots.map((t, i) => (
										<button
											type="button"
											key={i}
											onClick={() => setSlot(t)}
											className={`py-2 rounded-lg border text-center transition
												${slot === t
												? "bg-blue-600 text-white border-blue-600"
												: "border-gray-300 hover:bg-gray-100"}`}
										>
											{t}
										</button>
									))}
								</div>
							</div>

							<textarea
								rows={4}
								placeholder="Message (Optional)"
								className="w-full p-3 border rounded-lg"
								onChange={(e) => setForm({ ...form, message: e.target.value })}
							/>

							<button
								type="submit"
								disabled={!date || !slot}
								className="w-full bg-[#1e5483] hover:bg-[#153b5b] text-white py-4 rounded-full text-lg transition font-semibold disabled:bg-gray-400"
							>
								Book Appointment →
							</button>
						</form>
					)}
				</div>
			</div>
		</section>
	);
}
