import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (formData.subject.trim().length < 3) {
      newErrors.subject = "Please enter a subject";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitted(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-green-600 text-white py-16 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>

        <p className="text-green-50 max-w-2xl mx-auto">
          Have a question or need help? We'd love to hear from you. Send us a
          message.
        </p>
      </section>

      {/* Contact Content */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Get in Touch
            </h2>

            <ContactInfo
              icon={<Mail size={22} />}
              title="Email"
              value="support@careplus.com"
            />

            <ContactInfo
              icon={<Phone size={22} />}
              title="Phone"
              value="+20 100 000 0000"
            />

            <ContactInfo
              icon={<MapPin size={22} />}
              title="Address"
              value="Egypt"
            />

            <ContactInfo
              icon={<Clock size={22} />}
              title="Working Hours"
              value="Sunday - Thursday"
            />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm">
            {!submitted ? (
              <>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Send Us a Message
                </h2>

                <p className="text-gray-500 mb-8">
                  Fill out the form below and we'll get back to you.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        maxLength={100}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
                      />

                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        maxLength={254}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
                      />

                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="mt-6">
                    <label className="block text-sm font-medium mb-2">
                      Subject
                    </label>

                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Enter message subject"
                      maxLength={150}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
                    />

                    {errors.subject && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="mt-6">
                    <label className="block text-sm font-medium mb-2">
                      Message
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      rows="5"
                      maxLength={2000}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 resize-none"
                    />

                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="mt-6 flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-16">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Send size={28} className="text-green-600" />
                </div>

                <h2 className="text-2xl font-bold text-gray-800">
                  Message Submitted!
                </h2>

                <p className="text-gray-500 mt-3">
                  This is a demo. Your message has not actually been sent.
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      subject: "",
                      message: "",
                    });
                    setErrors({});
                  }}
                  className="mt-6 text-green-600 font-medium hover:underline"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfo({ icon, title, value }) {
  return (
    <div className="flex items-start gap-4">
      <div className="bg-green-100 text-green-600 p-3 rounded-lg">{icon}</div>

      <div>
        <h3 className="font-bold text-gray-800">{title}</h3>

        <p className="text-gray-500 mt-1">{value}</p>
      </div>
    </div>
  );
}

export default Contact;
