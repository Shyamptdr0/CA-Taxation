import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-gray-900 text-gray-200 py-16">
			<div className="max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-4 gap-12">

				{/* ✅ Company Info */}
				<div>
					<h3 className="text-xl font-semibold text-white">Sudhesh Bordia & Company</h3>
					<p className="text-gray-400 mt-3 leading-[1.7]">
						Leading Indirect Taxation Consultants in Indore, Madhya Pradesh.
						We provide GST compliance, customs advisory, tax planning
						and litigation support for businesses across India.
					</p>
				</div>

				{/* ✅ Services Links */}
				<div>
					<h4 className="font-semibold text-white text-lg">Services</h4>
					<ul className="mt-3 space-y-2 text-gray-400 text-[15px]">
						<li className="hover:text-white cursor-pointer">GST Compliance</li>
						<li className="hover:text-white cursor-pointer">Customs Advisory</li>
						<li className="hover:text-white cursor-pointer">Tax Planning</li>
						<li className="hover:text-white cursor-pointer">Litigation Support</li>
						<li className="hover:text-white cursor-pointer">Excise Services</li>
					</ul>
				</div>

				{/* ✅ Contact */}
				<div>
					<h4 className="font-semibold text-white text-lg">Contact</h4>
					<ul className="mt-3 space-y-3 text-gray-400 text-[15px]">
						<li className="flex items-center gap-2">
							<MapPin size={18} /> Indore, Madhya Pradesh
						</li>
						<li className="flex items-center gap-2">
							<Phone size={18} /> +91 98765 43210
						</li>
						<li className="flex items-center gap-2">
							<Mail size={18} /> contact@sudheshbordia.com
						</li>
						<li className="text-gray-400">Mon - Sat : 9 AM - 6 PM</li>
					</ul>
				</div>

				{/* ✅ Socials */}
				<div>
					<h4 className="font-semibold text-white text-lg">Connect</h4>
					<div className="flex gap-4 mt-4">
						<Facebook className="hover:text-white cursor-pointer" />
						<Linkedin className="hover:text-white cursor-pointer" />
						<Instagram className="hover:text-white cursor-pointer" />
					</div>
				</div>

			</div>

			{/* ✅ Bottom Bar */}
			<div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400 text-sm">
				<p>© {new Date().getFullYear()} Sudhesh Bordia and Company. All rights reserved.</p>

				<div className="mt-2 flex justify-center gap-6 text-gray-400">
					<a className="hover:text-white cursor-pointer">Privacy Policy</a>
					<a className="hover:text-white cursor-pointer">Terms of Service</a>
					<a className="hover:text-white cursor-pointer">Contact</a>
				</div>
			</div>
		</footer>
	);
}
