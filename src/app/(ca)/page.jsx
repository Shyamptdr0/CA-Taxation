"use client";
import { useState } from "react";

import Navbar from "@/app/(ca)/components/Navbar";
import Hero from "@/app/(ca)/components/Hero";
import About from "@/app/(ca)/components/About";
import Services from "@/app/(ca)/components/Services";
import Contact from "@/app/(ca)/components/Contact";
import BookSchedule from "@/app/(ca)/components/BookConsultation";

export default function Home() {
	const [openDialog, setOpenDialog] = useState(false);

	return (
		<>
			{/* ✅ Pass modal toggle to Navbar */}
			<Navbar setOpenDialog={setOpenDialog} />

			<Hero />
			<About />
			<Services />
			<Contact />

			{/* ✅ Modal Component */}
			{/*<BookSchedule open={openDialog} setOpen={setOpenDialog} />*/}
		</>
	);
}
