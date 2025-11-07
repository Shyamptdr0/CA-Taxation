import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-gray-900 text-gray-300 pt-16 pb-10">
			<div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

				{/* ✅ Company Info */}
				<div>
					<h3 className="text-xl font-semibold text-white">Sudhesh Bordia & Company</h3>
					<p className="text-gray-400 mt-3 leading-[1.7] text-sm sm:text-[15px]">
						Leading Indirect Taxation Consultants in Indore, Madhya Pradesh.
						We provide GST compliance, customs advisory, tax planning,
						and litigation support for businesses across India.
					</p>
				</div>

				{/* ✅ Services */}
				<div>
					<h4 className="font-semibold text-white text-lg">Services</h4>
					<ul className="mt-4 space-y-2 text-gray-400 text-sm sm:text-[15px]">
						<li className="hover:text-white cursor-pointer transition">GST Compliance</li>
						<li className="hover:text-white cursor-pointer transition">Customs Advisory</li>
						<li className="hover:text-white cursor-pointer transition">Tax Planning</li>
						<li className="hover:text-white cursor-pointer transition">Litigation Support</li>
						<li className="hover:text-white cursor-pointer transition">Excise Services</li>
					</ul>
				</div>

				{/* ✅ Contact */}
				<div>
					<h4 className="font-semibold text-white text-lg">Contact</h4>
					<ul className="mt-4 space-y-3 text-gray-400 text-sm sm:text-[15px]">
						<li className="flex items-start gap-2">
							<MapPin size={18} className="mt-1" /> Indore, Madhya Pradesh
						</li>
						<li className="flex items-center gap-2">
							<Phone size={18} /> +91 98765 43210
						</li>
						<li className="flex items-center gap-2">
							<Mail size={18} /> contact@sudheshbordia.com
						</li>
						<li>Mon – Sat: 9 AM – 6 PM</li>
					</ul>
				</div>

				{/* ✅ Social Connect */}
				<div>
					<h4 className="font-semibold text-white text-lg">Connect</h4>
					<div className="flex gap-4 mt-4">
						{[
							{ icon: Facebook },
							{ icon: Linkedin },
							{ icon: Instagram },
						].map((item, index) => {
							const IconComponent = item.icon;
							return (
								<div
									key={index}
									className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition cursor-pointer"
								>
									<IconComponent size={20} />
								</div>
							);
						})}
					</div>
				</div>
			</div>

			{/* ✅ Bottom Bar */}
			<div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400 text-sm">
				<p>© {new Date().getFullYear()} Sudhesh Bordia & Company. All rights reserved.</p>

				<div className="mt-3 flex flex-wrap justify-center gap-6">
					<a className="hover:text-white transition cursor-pointer">Privacy Policy</a>
					<a className="hover:text-white transition cursor-pointer">Terms of Service</a>
					<a className="hover:text-white transition cursor-pointer">Contact</a>
				</div>
			</div>
		</footer>
	);
}
