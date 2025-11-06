import Hero from "@/app/(ca)/components/Hero";
import About from "@/app/(ca)/components/About";
import Services from "@/app/(ca)/components/Services";
import Contact from "@/app/(ca)/components/Contact";
import BookSchedule from "@/app/(ca)/components/BookConsultation";

export default function Home() {
	return (
		<>
			<Hero />
			<About />
			<Services />
			<Contact />
			<BookSchedule/>
		</>
	);
}
