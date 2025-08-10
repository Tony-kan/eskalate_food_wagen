// src/components/Footer.tsx

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-4">Company</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#" className="hover:text-amber-500">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-amber-500">
                Our Team
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-amber-500">
                Careers
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Help & support</li>
            <li>Partner with us</li>
            <li> Ride with us </li>
          </ul>
        </div>
      </div>
      <div className="bg-black text-center py-4">
        <p className="text-white">
          All rights reserved.&copy;Your company , {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
