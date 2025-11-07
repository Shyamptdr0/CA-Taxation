"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar({ setOpenDialog }) {
	const [open, setOpen] = useState(false);
	const [activeLink, setActiveLink] = useState("#home");

	const links = [
		{ name: "Home", href: "#home" },
		{ name: "About", href: "#about" },
		{ name: "Services", href: "#services" },
		{ name: "Contact", href: "#contact" },
	];

	// ✅ Smooth Scroll
	const smoothScroll = (e, href) => {
		e.preventDefault();
		const section = document.querySelector(href);
		if (section) {
			const top = section.offsetTop - 120;
			window.scrollTo({ top, behavior: "smooth" });
		}
		setActiveLink(href);
		setOpen(false);
	};

	// ✅ Auto highlight based on scroll
	useEffect(() => {
		const sections = links.map((l) => document.querySelector(l.href));
		const onScroll = () => {
			const scrollPos = window.scrollY + 150;
			sections.forEach((sec, i) => {
				if (sec && scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
					setActiveLink(links[i].href);
				}
			});
		};
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// ✅ Prevent body from scrolling when mobile menu open
	useEffect(() => {
		document.body.style.overflow = open ? "hidden" : "auto";
	}, [open]);

	return (
		<nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/60 border-b border-gray-200">
			<div className="max-w-7xl mx-auto px-4 md:px-12 flex justify-between items-center h-20">

				{/* Logo */}
				<Link href="/" className="font-mono text-lg md:text-2xl font-semibold tracking-wide">
					Sudhesh Bordia & Consultants
				</Link>

				{/* Desktop Menu */}
				<div className="hidden md:flex flex-1 justify-center gap-10 text-lg font-light">
					{links.map((link, i) => (
						<a
							key={i}
							href={link.href}
							onClick={(e) => smoothScroll(e, link.href)}
							className={`relative px-2 py-1 transition cursor-pointer
								after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-full after:bg-black after:rounded-full after:scale-x-0
								after:duration-300 hover:after:scale-x-100
								${activeLink === link.href ? "text-blue-700 after:scale-x-100 font-medium" : ""}`}
						>
							{link.name}
						</a>
					))}
				</div>

				{/* ✅ Desktop Book Button (opens modal) */}
				{/*<div className="hidden md:block">*/}
				{/*	<button*/}
				{/*		onClick={() => setOpenDialog(true)}*/}
				{/*		className="bg-[#1e5483] hover:bg-[#153b5b] text-white px-5 py-2 rounded-full shadow-sm transition font-medium"*/}
				{/*	>*/}
				{/*		Book Consultation*/}
				{/*	</button>*/}
				{/*</div>*/}

				{/* Mobile Toggle */}
				<button className="md:hidden text-gray-800" onClick={() => setOpen(!open)}>
					{open ? <X size={26} /> : <Menu size={26} />}
				</button>
			</div>

			{/* ✅ Mobile Menu */}
			<div className={`md:hidden bg-white border-t shadow-lg overflow-hidden transition-all duration-300
				${open ? "max-h-[400px]" : "max-h-0"}`}>
				<div className="flex flex-col gap-3 px-6 py-4 text-gray-700 text-lg">

					{links.map((link, i) => (
						<a
							key={i}
							href={link.href}
							onClick={(e) => smoothScroll(e, link.href)}
							className={`px-4 py-3 rounded-md transition border
								${activeLink === link.href
								? "bg-blue-50 border-blue-600 text-blue-700"
								: "border-gray-300 hover:border-blue-600 hover:text-blue-700"}`}
						>
							{link.name}
						</a>
					))}

					{/* ✅ Mobile Book Button */}
					{/*<button*/}
					{/*	onClick={() => { setOpen(false); setOpenDialog(true); }}*/}
					{/*	className="mt-2 w-full bg-[#1e5483] text-white text-center rounded-md py-3 font-medium hover:bg-[#153b5b] transition"*/}
					{/*>*/}
					{/*	Book Consultation*/}
					{/*</button>*/}
				</div>
			</div>
		</nav>
	);
}
