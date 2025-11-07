"use client";
import { useState } from "react";
import { CalendarDays, CheckCircle, X } from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

const timeSlots = ["10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"];

export default function BookSchedule({ open, setOpen }) {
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
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent className="max-w-md w-[95%] sm:w-full rounded-2xl p-6 sm:p-8 border-none shadow-2xl bg-white/90 backdrop-blur-md">

				{/* ✅ Header */}
				<DialogHeader className="flex justify-between items-center border-b pb-3">
					<DialogTitle className="text-xl sm:text-2xl font-semibold text-gray-900">
						Book Consultation
					</DialogTitle>

					<button
						onClick={() => setOpen(false)}
						className="p-1 hover:bg-gray-200 rounded-full transition"
					>
						<X className="text-gray-600" />
					</button>
				</DialogHeader>

				{/* ✅ Body */}
				<div className="mt-5">
					{done ? (
						<div className="text-center py-8">
							<CheckCircle className="text-green-600 w-16 h-16 mx-auto" />
							<p className="text-green-700 text-xl font-semibold mt-3">
								Booking Successful!
							</p>
							<p className="text-gray-600 text-sm">
								We will contact you shortly.
							</p>
						</div>
					) : (
						<form onSubmit={submit} className="space-y-4">

							{/* Name */}
							<input
								type="text"
								required
								placeholder="Full Name"
								className="w-full p-3 border rounded-xl text-gray-800 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500 transition"
								onChange={(e) => setForm({ ...form, name: e.target.value })}
							/>

							{/* Phone */}
							<input
								type="text"
								required
								placeholder="Phone Number"
								className="w-full p-3 border rounded-xl text-gray-800 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500 transition"
								onChange={(e) => setForm({ ...form, phone: e.target.value })}
							/>

							{/* Email */}
							<input
								type="email"
								required
								placeholder="Email Address"
								className="w-full p-3 border rounded-xl text-gray-800 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500 transition"
								onChange={(e) => setForm({ ...form, email: e.target.value })}
							/>

							{/* Date Picker */}
							<div className="flex items-center gap-3 border p-3 rounded-xl focus-within:ring-2 focus-within:ring-blue-500 transition">
								<CalendarDays className="text-gray-600" />
								<input
									type="date"
									required
									className="flex-1 outline-none text-gray-700 text-sm sm:text-base"
									onChange={(e) => setDate(e.target.value)}
								/>
							</div>

							{/* Time Slots */}
							<div>
								<p className="text-gray-800 font-medium mb-2 text-sm sm:text-base">
									Select Time Slot:
								</p>
								<div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
									{timeSlots.map((t, i) => (
										<button
											type="button"
											key={i}
											onClick={() => setSlot(t)}
											className={`py-2 rounded-lg border text-center text-xs sm:text-sm transition-all
												${slot === t
												? "bg-blue-600 text-white border-blue-600 scale-[1.03] shadow-md"
												: "border-gray-300 hover:bg-gray-100"}`}
										>
											{t}
										</button>
									))}
								</div>
							</div>

							{/* Message */}
							<textarea
								rows={3}
								placeholder="Message (Optional)"
								className="w-full p-3 border rounded-xl text-gray-700 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500 transition"
								onChange={(e) => setForm({ ...form, message: e.target.value })}
							/>

							{/* Submit Button */}
							<button
								type="submit"
								disabled={!date || !slot}
								className="w-full bg-[#1e5483] hover:bg-[#153b5b] text-white py-3 rounded-full text-sm sm:text-lg transition font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
							>
								Book Appointment →
							</button>
						</form>
					)}
				</div>
			</DialogContent>
		</Dialog>
	);
}
