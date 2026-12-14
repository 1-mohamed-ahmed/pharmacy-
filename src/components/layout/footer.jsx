function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-bold">
            Care<span className="text-green-500">Plus</span>
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            Your trusted online pharmacy. We care about your health and
            well-being.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>

          <ul className="space-y-3 text-gray-400">
            <li>Home</li>
            <li>Medicines</li>
            <li>About Us</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>

          <p className="text-gray-400">Email: support@careplus.com</p>
          <p className="text-gray-400 mt-2">Phone: +20 100 000 0000</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
