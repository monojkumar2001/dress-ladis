"use client";
import { FaCheckCircle, FaLock } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    deliveryArea: "inside",
    phoneCode: "+880",
  });
  const [selectedPackage, setSelectedPackage] = useState("pressure-machine");
  const [packageQuantity, setPackageQuantity] = useState(1);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", {
      formData,
      selectedPackage,
      packageQuantity,
    });
  };
  const sizeData = [
    { size: "M", chest: '38"', length: '27"' },
    { size: "L", chest: '40"', length: '28"' },
    { size: "XL", chest: '42"', length: '29"' },
    { size: "XXL", chest: '44"', length: '30"' },
  ];
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header Section */}
      <header className="text-center pt-8">
        <div className="justify-center items-center flex">
          <Image src="/images/logo.png" alt="Logo" width={100} height={100} />
        </div>
        <div className="max-w-3xl mx-auto px-4 my-4">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 px-4 leading-snug md:leading-tight">
            <span className="text-green-500">নিজের স্টাইলে হোন অনন্য</span>
          </h2>
          <h4 className=" text-2xl md:text-5xl font-bold text-gray-900 mb-6 px-4 leading-snug md:leading-tight">
            প্রিমিয়াম এমব্রয়ডারি লাক্সারি ড্রেস ২০২৬ কালেকশন
          </h4>
        </div>
        <div className="max-w-6xl mx-auto px-4 my-4">
          <p className="text-center text-sm md:text-xl p-2 text-black">
            নরম প্যাস্টেল রঙ, সূক্ষ্ম হাতে করা এমব্রয়ডারি এবং রাজকীয় ফিনিশ —
            আপনার প্রতিটি মুহূর্তকে করে তুলবে আরও বিশেষ ✨
          </p>
        </div>
        <div className="max-w-3xl mx-auto px-4 pt-8 pb-12 md:pb-16">
          <div className="relative mb-8 rounded-lg overflow-hidden shadow-2xl mx-2 md:mx-0">
            <div className="relative w-full aspect-video bg-black rounded-lg">
              <iframe
                className="w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/ewKELV3noMQ?si=mJLLLI84lIXS224_"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
          </div>
          <a
            href="#order-form"
            className="inline-block bg-green-500 text-white px-4 py-2 md:px-8 md:py-4 mt-6 rounded-md font-bold text-lg md:text-2xl transition shadow-lg text-center"
          >
            অর্ডার করতে ক্লিক করুন
          </a>
        </div>
        <section className="bg-gray-100 py-12 md:py-24">
          <div className="max-w-6xl  mx-auto px-4 ">
            <div className="grid md:grid-cols-3 gap-6 mb-8 items-center">
              {/* Product 1 */}
              <div className="bg-white group rounded-lg shadow-lg text-center overflow-hidden">
                {/* Image Wrapper */}
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src="/images/produt.png"
                    alt="Dress 1"
                    width={800}
                    height={650}
                    className="w-full transform transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 pb-2">
                    Price: ৳ 1790
                  </h3>

                  <a
                    href="#order-form"
                    className="inline-block bg-green-500 text-white px-4 py-2 md:px-8 md:py-3 rounded-md font-bold text-base md:text-xl w-full transition shadow-lg text-center hover:bg-gray-800"
                  >
                    অর্ডার করুন
                  </a>
                </div>
              </div>
              {/* Product 1 */}
              <div className="bg-white group rounded-lg shadow-lg text-center overflow-hidden">
                {/* Image Wrapper */}
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src="/images/product-2.png"
                    alt="Dress 1"
                    width={800}
                    height={650}
                    className="w-full transform transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 pb-2">
                    Price: ৳ 1790
                  </h3>

                  <a
                    href="#order-form"
                    className="inline-block bg-green-500 text-white px-4 py-2 md:px-8 md:py-3 rounded-md font-bold text-base md:text-xl w-full transition shadow-lg text-center hover:bg-gray-800"
                  >
                    অর্ডার করুন
                  </a>
                </div>
              </div>
              {/* Product 1 */}
              <div className="bg-white group rounded-lg shadow-lg text-center overflow-hidden">
                {/* Image Wrapper */}
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src="/images/product-3.png"
                    alt="Dress 1"
                    width={800}
                    height={650}
                    className="w-full transform transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 pb-2">
                    Price: ৳ 1790
                  </h3>

                  <a
                    href="#order-form"
                    className="inline-block bg-green-500 text-white px-4 py-2 md:px-8 md:py-3 rounded-md font-bold text-base md:text-xl w-full transition shadow-lg text-center hover:bg-gray-800"
                  >
                    অর্ডার করুন
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>
      {/* why choose us section */}
      <section className="py-12 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 mb-8 items-center">
            {/* Left Side - Image */}
            <div className="flex justify-center">
              <Image
                src="/images/produt.png"
                alt="Dress"
                width={800}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>

            {/* Right Side - Content */}
            <div>
              <h2 className="text-xl md:text-3xl  p-2  font-bold  mb-8 text-black">
                কেন এই ড্রেসটি বেছে নিবেন?
              </h2>
              <ul className="space-y-6 md:space-y-8">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-2xl">✔</span>
                  <div>
                    <strong className="text-lg font-semibold text-gray-900">
                      প্রিমিয়াম কোয়ালিটি ফেব্রিক
                    </strong>
                    <br />
                    <span className="text-gray-600">
                      হালকা, আরামদায়ক এবং ত্বকবান্ধব কাপড়।
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-2xl">✔</span>
                  <div>
                    <strong className="text-lg font-semibold text-gray-900">
                      নিখুঁত এমব্রয়ডারি কাজ
                    </strong>
                    <br />
                    <span className="text-gray-600">
                      সুন্দর ফুলেল নকশা যা আপনাকে দেবে অভিজাত লুক।
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-2xl">✔</span>
                  <div>
                    <strong className="text-lg font-semibold text-gray-900">
                      পারফেক্ট ফিটিং
                    </strong>
                    <br />
                    <span className="text-gray-600">
                      স্টাইলিশ কাটিং যা আপনাকে দিবে এলিগেন্ট সিলুয়েট।
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-2xl">✔</span>
                  <div>
                    <strong className="text-lg font-semibold text-gray-900">
                      যেকোনো বিশেষ অনুষ্ঠানের জন্য উপযুক্ত
                    </strong>
                    <br />
                    <span className="text-gray-600">
                      বিয়ে, পার্টি, ঈদ বা পারিবারিক অনুষ্ঠান — সবখানেই
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center gap-4 pt-8">
            <h3 className="text-xl md:text-3xl font-bold text-black">
              রেগুলার প্রাইস:
              <span className="text-red-500 line-through"> ২৭৯৯</span> টাকা
            </h3>
            <h3 className="text-xl md:text-3xl font-bold text-black">
              অফার প্রাইস মাত্র:
              <span className="text-green-500 text-2xl md:text-4xl ">
                {" "}
                1790
              </span>{" "}
              টাকা
            </h3>

            <a
              href="#order-form"
              className="inline-block bg-green-500 text-white px-4 py-2 md:px-8 md:py-4 rounded-md font-bold text-lg md:text-2xl transition shadow-lg text-center"
            >
              অর্ডার করতে ক্লিক করুন
            </a>
            <a
              href="tel:01841829544"
              className="inline-block bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 md:px-8 md:py-3 rounded-md font-bold text-sm md:text-lg transition shadow-lg  text-center"
            >
              কল করুন : 01841829544
            </a>
          </div>
        </div>
      </section>

      {/* Order Section */}
      <section id="order-form" className="py-12 md:py-24 bg-gray-100">
        {/* Main Order Form Container */}
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            {/* Phone Number Header */}
            <div className="max-w-6xl mx-auto px-4 py-4">
              <p className="text-center text-green-500 text-base md:text-2xl font-semibold">
                কোন প্রশ্ন বা সাহায্য লাগলে কল করুনঃ 01953630651
              </p>
            </div>

            {/* Instruction Text */}
            <div className="max-w-6xl mx-auto px-4 pb-6">
              <p className="text-center text-black text-lg md:text-2xl font-semibold">
                অর্ডার করতে নিচের ফর্মটি সম্পূর্ণ পূরন করুন
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column - Billing Details */}
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                  Billing details
                </h2>

                {/* Name Field */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    আপনার নামঃ <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Address Field */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    সম্পূর্ণ ঠিকানাঃ <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Phone Number Field */}
                <div className="mb-6">
                  <label className="block text-gray-700 font-medium mb-2">
                    ফোন নাম্বারঃ <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="phoneCode"
                      value={formData.phoneCode}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="+880">🇧🇩 +880</option>
                      <option value="+1">🇺🇸 +1</option>
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Package Selection */}
                <div className="mb-4">
                  <p className="text-red-600 font-semibold mb-4 text-lg">
                    যে প্যাকেজটি নিতে চান সিলেক্ট করুন
                  </p>

                  <div className="border border-gray-300 rounded-lg p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <label
                        htmlFor="product-1"
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <input
                          type="radio"
                          id="product-1"
                          name="package"
                          value="pressure-machine"
                          checked={selectedPackage === "pressure-machine"}
                          onChange={(e) => setSelectedPackage(e.target.value)}
                          className="w-5 h-5 flex-shrink-0 text-orange-500 focus:ring-orange-500"
                        />
                        <Image
                          src="/images/produt.png"
                          alt="ELAF Signature Chiffon Collection-26 | ESA-4B MINT MEADOW"
                          width={60}
                          height={60}
                          className="object-contain flex-shrink-0"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            ELAF Signature Chiffon Collection-26 | ESA-4B MINT
                            MEADOW
                          </p>
                          <p className="text-gray-600 text-sm">
                            x {packageQuantity}
                          </p>
                        </div>
                      </label>
                      <div className="flex items-center justify-between sm:justify-end gap-4 sm:ml-auto">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPackageQuantity(
                                Math.max(1, packageQuantity - 1),
                              );
                            }}
                            className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-100 text-lg"
                          >
                            –
                          </button>
                          <span className="w-8 text-center font-medium">
                            {packageQuantity}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPackageQuantity(packageQuantity + 1);
                            }}
                            className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-bold text-gray-900">
                          ৳ {(packageQuantity * 1790).toLocaleString("en-US")}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-300 rounded-lg p-4 mt-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <label
                        htmlFor="product-2"
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <input
                          type="radio"
                          id="product-2"
                          name="package"
                          value="pressure-machine"
                          checked={selectedPackage === "pressure-machine"}
                          onChange={(e) => setSelectedPackage(e.target.value)}
                          className="w-5 h-5 flex-shrink-0 text-orange-500 focus:ring-orange-500"
                        />
                        <Image
                          src="/images/product-2.png"
                          alt="ELAF Signature Chiffon Collection-26 | ESA-4B MINT MEADOW"
                          width={60}
                          height={60}
                          className="object-contain flex-shrink-0"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            presure machine
                          </p>
                          <p className="text-gray-600 text-sm">
                            x {packageQuantity}
                          </p>
                        </div>
                      </label>
                      <div className="flex items-center justify-between sm:justify-end gap-4 sm:ml-auto">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPackageQuantity(
                                Math.max(1, packageQuantity - 1),
                              );
                            }}
                            className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-100 text-lg"
                          >
                            –
                          </button>
                          <span className="w-8 text-center font-medium">
                            {packageQuantity}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPackageQuantity(packageQuantity + 1);
                            }}
                            className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-bold text-gray-900">
                          ৳ {(packageQuantity * 1790).toLocaleString("en-US")}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-300 rounded-lg p-4 mt-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <label
                        htmlFor="product-2"
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <input
                          type="radio"
                          id="product-2"
                          name="package"
                          value="pressure-machine"
                          checked={selectedPackage === "pressure-machine"}
                          onChange={(e) => setSelectedPackage(e.target.value)}
                          className="w-5 h-5 flex-shrink-0 text-orange-500 focus:ring-orange-500"
                        />
                        <Image
                          src="/images/product-3.png"
                          alt="ELAF Signature Chiffon Collection-26 | ESA-4B MINT MEADOW"
                          width={60}
                          height={60}
                          className="object-contain flex-shrink-0"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            presure machine
                          </p>
                          <p className="text-gray-600 text-sm">
                            x {packageQuantity}
                          </p>
                        </div>
                      </label>
                      <div className="flex items-center justify-between sm:justify-end gap-4 sm:ml-auto">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPackageQuantity(
                                Math.max(1, packageQuantity - 1),
                              );
                            }}
                            className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-100 text-lg"
                          >
                            –
                          </button>
                          <span className="w-8 text-center font-medium">
                            {packageQuantity}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPackageQuantity(packageQuantity + 1);
                            }}
                            className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-bold text-gray-900">
                          ৳ {(packageQuantity * 1790).toLocaleString("en-US")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Order Summary */}
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                  Your order
                </h2>

                {/* Order Summary Table */}
                <div className="border-b border-gray-300 pb-4 mb-4 overflow-x-auto">
                  <table className="w-full min-w-[200px]">
                    <thead>
                      <tr className="border-b border-gray-300">
                        <th className="text-left py-2 font-semibold text-gray-900 text-sm md:text-base">
                          Product
                        </th>
                        <th className="text-right py-2 font-semibold text-gray-900 text-sm md:text-base">
                          Subtotal
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="py-3">
                          <div className="flex items-center gap-2 md:gap-3">
                            <Image
                              src="/images/produt.png"
                              alt="ELAF Signature Chiffon Collection-26 | ESA-4B MINT MEADOW"
                              width={50}
                              height={50}
                              className="object-contain flex-shrink-0"
                            />
                            <span className="text-gray-700 text-sm md:text-base">
                              ELAF Signature Chiffon Collection-26 | ESA-4B MINT
                              MEADOW
                            </span>
                          </div>
                        </td>
                        <td className="text-right py-3 text-gray-700 text-sm md:text-base whitespace-nowrap">
                          × {packageQuantity} ৳{" "}
                          {(packageQuantity * 1790).toLocaleString("en-US")}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Subtotal */}
                <div className="flex justify-between py-3 border-b border-gray-300">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="text-gray-700">
                    ৳ {(packageQuantity * 1790).toLocaleString("en-US")}
                  </span>
                </div>

                {/* Shipping Options */}
                <div className="py-3 border-b border-gray-300">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Shipping</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="deliveryArea"
                        value="inside"
                        checked={formData.deliveryArea === "inside"}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-gray-700"> ঢাকার মধ্যে</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="deliveryArea"
                        value="outside"
                        checked={formData.deliveryArea === "outside"}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-gray-700">ঢাকার বাহিরে</span>
                    </label>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between py-4 border-b border-gray-300">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-gray-900">
                    ৳ {(packageQuantity * 1790).toLocaleString("en-US")}
                  </span>
                </div>

                {/* Payment Method */}
                <div className="py-4 border-b border-gray-300">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Cash on delivery
                  </h3>
                  <div className="bg-gray-100 p-3 rounded-md">
                    <p className="text-gray-600 text-sm">
                      Pay with cash upon delivery.
                    </p>
                  </div>
                </div>

                {/* Privacy Policy */}
                <p className="text-xs text-gray-500 mt-4 mb-6">
                  Your personal data will be used to process your order, support
                  your experience throughout this website, and for other
                  purposes described in our privacy policy.
                </p>

                {/* Place Order Button */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full bg-green-500 hover:bg-[#e55a00] text-white font-bold py-3 md:py-4 px-4 md:px-6 rounded-md flex items-center justify-center gap-2 transition shadow-lg text-sm md:text-base"
                >
                  <FaLock className="text-sm flex-shrink-0" />
                  <span>
                    Place Order ৳{" "}
                    {(packageQuantity * 1790).toLocaleString("en-US")}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6">
        <div className="max-w-6xl mx-auto px-4 text-center overflow-x-hidden">
          <p className="mb-4">All Right Reserved © 2025 | Royel Nobel</p>
          <div className="flex justify-center gap-4">
            <a
              href="tel:01841829544"
              className="w-10 h-10 bg-grentext-green-500 rounded-full flex items-center justify-center transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </a>
            <a
              href="https://wa.link/griihr"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
