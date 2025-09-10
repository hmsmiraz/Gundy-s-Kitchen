"use client"

import React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, Upload, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [selectedCake, setSelectedCake] = useState<{ type: string; price: string } | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentReviewSlide, setCurrentReviewSlide] = useState(0)

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)

    const orderDetails = {
      name: formData.get("name"),
      mobile: formData.get("mobile"),
      address: formData.get("address"),
      cakeType: formData.get("cake-type"),
      specialInstructions: formData.get("special-instructions") || "None",
      selectedCake: selectedCake ? `${selectedCake.type} - ${selectedCake.price}` : "Not selected from pricing",
    }

    const emailBody = `
New Cake Order from Gundy's Kitchen Website:

Customer Details:
- Name: ${orderDetails.name}
- Mobile: ${orderDetails.mobile}
- Address: ${orderDetails.address}

Order Details:
- Cake Type: ${orderDetails.cakeType}
- Selected from Pricing: ${orderDetails.selectedCake}
- Special Instructions: ${orderDetails.specialInstructions}

Note: Customer has uploaded design reference and transaction screenshot as attachments.

Please contact the customer to confirm the order details.
    `.trim()

    const subject = `New Cake Order - ${orderDetails.name}`
    const mailtoLink = `mailto:gundyafsana@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`

    window.location.href = mailtoLink
  }

  const scrollToOrder = (type: string, price: string) => {
    setSelectedCake({ type, price })
    document.getElementById("order-section")?.scrollIntoView({ behavior: "smooth" })
  }

  const galleryItems = [
    { name: "Bubble Box", price: "$24.95", image: "colorful bubble cake in gift box" },
    { name: "Mother's Day", price: "$29.95", image: "elegant pink mothers day cake" },
    { name: "Disney Princess", price: "$34.95", image: "disney princess themed cake" },
    { name: "Bloom Box", price: "$39.95", image: "flower arrangement cake in wooden box" },
    { name: "Chocolate Delight", price: "$32.95", image: "rich chocolate cake with berries" },
    { name: "Vanilla Dream", price: "$28.95", image: "vanilla cake with cream frosting" },
  ]

  const reviews = [
    {
      name: "Liam Parker",
      text: "The Cake Tasted Absolutely Amazing. I ordered the Cake for My Daughter's First Birthday and Everyone Loved It!",
      rating: 5,
    },
    {
      name: "Noah Collins",
      text: "Incredible Flavors, Amazing Design, Top Notch Delivery. My Sister was So Happy with Her Birthday Cake!",
      rating: 5,
    },
    {
      name: "Mason Reed",
      text: "Got Cake from A Shop For Thanks To My Incredible Delivery. Special Cake For My Daughter.",
      rating: 5,
    },
    {
      name: "Emma Wilson",
      text: "Outstanding quality and beautiful presentation. The chocolate cake was moist and delicious. Highly recommend!",
      rating: 5,
    },
    {
      name: "Oliver Brown",
      text: "Perfect for our anniversary celebration. The custom design exceeded our expectations. Will order again!",
      rating: 5,
    },
    {
      name: "Sophia Davis",
      text: "Amazing customer service and the cake was delivered on time. The vanilla flavor was absolutely divine!",
      rating: 5,
    },
  ]

  const getItemsPerSlide = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 640) return 1 // mobile
      if (window.innerWidth < 1024) return 2 // tablet
      return 4 // desktop
    }
    return 4
  }

  const [itemsPerSlide, setItemsPerSlide] = useState(4)

  React.useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getItemsPerSlide())
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(galleryItems.length / itemsPerSlide))
  }

  const prevSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + Math.ceil(galleryItems.length / itemsPerSlide)) % Math.ceil(galleryItems.length / itemsPerSlide),
    )
  }

  const getReviewsPerSlide = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 640) return 1 // mobile
      if (window.innerWidth < 1024) return 2 // tablet
      return 3 // desktop
    }
    return 3
  }

  const [reviewsPerSlide, setReviewsPerSlide] = useState(3)

  React.useEffect(() => {
    const handleReviewResize = () => {
      setReviewsPerSlide(getReviewsPerSlide())
    }

    handleReviewResize()
    window.addEventListener("resize", handleReviewResize)
    return () => window.removeEventListener("resize", handleReviewResize)
  }, [])

  const nextReviewSlide = () => {
    setCurrentReviewSlide((prev) => (prev + 1) % Math.ceil(reviews.length / reviewsPerSlide))
  }

  const prevReviewSlide = () => {
    setCurrentReviewSlide(
      (prev) => (prev - 1 + Math.ceil(reviews.length / reviewsPerSlide)) % Math.ceil(reviews.length / reviewsPerSlide),
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center space-x-2">
          <img
            src="/favicon.ico"
            alt="Gundy's Kitchen Logo"
            className="w-10 h-10 rounded-full transition-transform duration-300 hover:scale-110"
          />
          <div className="text-xl font-bold text-black">Gundy's Kitchen</div>
        </div>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-black transition-colors duration-300">
            Home
          </a>
        </nav>
        <Button
          onClick={() => document.getElementById("order-section")?.scrollIntoView({ behavior: "smooth" })}
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
        >
          Order Now
        </Button>
      </header>

      {/* Hero Section */}
      <section className="px-3 py-6">
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-4 text-balance leading-tight animate-fade-in">
            Delivering Incredible
            <br />
            Moments
          </h1>
          <Button
            onClick={() => document.getElementById("order-section")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full text-lg transition-all duration-300 hover:shadow-lg hover:scale-105 relative z-10"
          >
            Order Now
          </Button>
        </div>

        {/* Hero Cakes */}
        <div className="relative max-w-6xl mx-auto mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 items-center">
            <div className="relative group">
              <img
                src="/chocolate-drip-cake-with-berries-and-cream.jpg"
                alt="Chocolate Berry Cake"
                className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-105 group-hover:shadow-xl"
              />
            </div>
            <div className="relative sm:col-span-2 md:col-span-1 group">
              <img
                src="/pink-strawberry-cake-with-chocolate-drip-and-berri.jpg"
                alt="Pink Strawberry Cake"
                className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-105 group-hover:shadow-xl"
              />
            </div>
            <div className="relative sm:col-start-2 md:col-start-3 group">
              <img
                src="/chocolate-birthday-cake-with-strawberries-and-drip.jpg"
                alt="Chocolate Birthday Cake"
                className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-110 group-hover:shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-3 py-6 bg-gray-50">
        <h2 className="text-2xl md:text-3xl font-bold text-black text-center mb-6">Our Pricing</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 max-w-7xl mx-auto">
          {/* Chocolate Cake */}
          <Card className="p-3 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white group hover:-translate-y-2">
            <div className="text-center">
              <img
                src="/chocolate-drip-cake-with-berries-and-cream.jpg"
                alt="Chocolate Cake"
                className="w-full h-40 object-cover rounded-lg mb-2 transition-transform duration-500 group-hover:scale-110"
              />
              <h3 className="text-lg font-bold text-black mb-1">Chocolate Flavour Cake</h3>
              <p className="text-gray-600 mb-2 text-sm">1 pound</p>
              <div className="text-xl font-bold text-pink-500 mb-3">৳850</div>
              <Button
                onClick={() => scrollToOrder("Chocolate Flavour Cake (1 pound)", "৳850")}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 py-2 text-sm"
              >
                Order Now
              </Button>
            </div>
          </Card>

          {/* Vanilla Cake */}
          <Card className="p-3 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white group hover:-translate-y-2">
            <div className="text-center">
              <img
                src="/pink-strawberry-cake-with-chocolate-drip-and-berri.jpg"
                alt="Vanilla Cake"
                className="w-full h-40 object-cover rounded-lg mb-2 transition-transform duration-500 group-hover:scale-110"
              />
              <h3 className="text-lg font-bold text-black mb-1">Vanilla Flavour Cake</h3>
              <p className="text-gray-600 mb-2 text-sm">1 pound</p>
              <div className="text-xl font-bold text-pink-500 mb-3">৳750</div>
              <Button
                onClick={() => scrollToOrder("Vanilla Flavour Cake (1 pound)", "৳750")}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 py-2 text-sm"
              >
                Order Now
              </Button>
            </div>
          </Card>

          {/* Malai Cake */}
          <Card className="p-3 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white border-2 border-pink-500 relative group hover:-translate-y-2">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-pink-500 text-white px-4 py-2 rounded-full text-xs font-semibold animate-pulse">
                Popular
              </span>
            </div>
            <div className="text-center">
              <img
                src="/chocolate-birthday-cake-with-strawberries-and-drip.jpg"
                alt="Malai Cake"
                className="w-full h-40 object-cover rounded-lg mb-2 transition-transform duration-500 group-hover:scale-110"
              />
              <h3 className="text-lg font-bold text-black mb-1">Malai Flavour Cake</h3>
              <p className="text-gray-600 mb-2 text-sm">1 pound</p>
              <div className="text-xl font-bold text-pink-500 mb-3">৳900</div>
              <Button
                onClick={() => scrollToOrder("Malai Flavour Cake (1 pound)", "৳900")}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 py-2 text-sm"
              >
                Order Now
              </Button>
            </div>
          </Card>

          {/* Roshmalai Cake */}
          <Card className="p-3 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white group hover:-translate-y-2">
            <div className="text-center">
              <img
                src="/chocolate-drip-cake-with-berries-and-cream.jpg"
                alt="Roshmalai Cake"
                className="w-full h-40 object-cover rounded-lg mb-2 transition-transform duration-500 group-hover:scale-110"
              />
              <h3 className="text-lg font-bold text-black mb-1">Roshmalai Flavour Cake</h3>
              <p className="text-gray-600 mb-2 text-sm">1 pound</p>
              <div className="text-xl font-bold text-pink-500 mb-3">৳1200</div>
              <Button
                onClick={() => scrollToOrder("Roshmalai Flavour Cake (1 pound)", "৳1200")}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 py-2 text-sm"
              >
                Order Now
              </Button>
            </div>
          </Card>

          {/* Strawberry Cake */}
          <Card className="p-3 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white group hover:-translate-y-2">
            <div className="text-center">
              <img
                src="/pink-strawberry-cake-with-chocolate-drip-and-berri.jpg"
                alt="Strawberry Cake"
                className="w-full h-40 object-cover rounded-lg mb-2 transition-transform duration-500 group-hover:scale-110"
              />
              <h3 className="text-lg font-bold text-black mb-1">Strawberry Flavour Cake</h3>
              <p className="text-gray-600 mb-2 text-sm">1 pound</p>
              <div className="text-xl font-bold text-pink-500 mb-3">৳800</div>
              <Button
                onClick={() => scrollToOrder("Strawberry Flavour Cake (1 pound)", "৳800")}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 py-2 text-sm"
              >
                Order Now
              </Button>
            </div>
          </Card>
        </div>

        {/* Custom Cake Section */}
        <div className="mt-6 max-w-md mx-auto">
          <Card className="p-3 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white border-2 border-orange-500 group hover:-translate-y-2">
            <div className="text-center">
              <img
                src="/chocolate-birthday-cake-with-strawberries-and-drip.jpg"
                alt="Custom Cake"
                className="w-full h-40 object-cover rounded-lg mb-2 transition-transform duration-500 group-hover:scale-110"
              />
              <h3 className="text-xl font-bold text-black mb-1">Custom Cake</h3>
              <p className="text-gray-600 mb-2 text-sm">Flavour and design wise customised cake</p>
              <div className="text-2xl font-bold text-orange-500 mb-3">Custom Price</div>
              <Button
                onClick={() => scrollToOrder("Custom Cake (Flavour and design wise customised)", "Custom Price")}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 py-2"
              >
                Order Now
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Gallery Slider */}
      <section className="px-3 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-black">A Few of Our Cakes</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full border-pink-500 text-pink-500 hover:bg-pink-50 bg-transparent w-8 h-8 transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full border-pink-500 text-pink-500 hover:bg-pink-50 bg-transparent w-8 h-8 transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(galleryItems.length / itemsPerSlide) }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                  {galleryItems
                    .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                    .map((cake, index) => (
                      <Card
                        key={index}
                        className="relative p-0 border-0 shadow-lg hover:shadow-2xl transition-all duration-700 group cursor-pointer overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50 hover:-translate-y-2 hover:rotate-1"
                      >
                        <div className="relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <img
                            src={`/chocolate-drip-cake-with-berries-and-cream.jpg`}
                            alt={cake.name}
                            className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
                          />
                          <div className="absolute top-3 right-3 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0 z-20">
                            <span className="text-white text-xs font-bold">♥</span>
                          </div>
                        </div>

                        <div className="p-3 relative z-20">
                          <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-pink-600 transition-colors duration-300">
                            {cake.name}
                          </h3>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full group-hover:bg-pink-100 group-hover:text-pink-600 transition-all duration-300">
                              Premium Quality
                            </span>
                            <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse group-hover:animate-bounce" />
                          </div>
                        </div>

                        <div className="absolute -top-2 -left-2 w-6 h-6 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-70 transition-all duration-500 animate-bounce" />
                        <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-purple-300 rounded-full opacity-0 group-hover:opacity-70 transition-all duration-700 animate-pulse" />
                      </Card>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center mt-3 gap-2">
          {Array.from({ length: Math.ceil(galleryItems.length / itemsPerSlide) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                currentSlide === index ? "bg-pink-500 shadow-lg" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="p-3 bg-gray-50">
        <h2 className="text-3xl font-bold text-black text-center mb-3">How it Works</h2>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
            {/* Step 1 */}
            <div className="text-center group">
              <div className="relative mb-3">
                <img
                  src="/chocolate-cake-with-berries-in-circular-frame.jpg"
                  alt="Choose Your Box"
                  className="w-64 h-64 mx-auto rounded-full transition-transform duration-500 group-hover:scale-105 group-hover:shadow-xl"
                />
                <div className="absolute -top-4 -left-4 text-6xl font-bold text-gray-600 transform -rotate-12 hidden sm:block opacity-40 transition-opacity duration-300 group-hover:opacity-60">
                  CHOCOLATE CAKE
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Choose Your Box</h3>
              <p className="text-gray-600 leading-relaxed">
                Surprise someone with our finest curated collection of cakes and treats, beautifully packaged and ready
                to delight.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center group">
              <div className="relative mb-3">
                <img
                  src="/pink-strawberry-cake-with-chocolate-drip.jpg"
                  alt="Personalize the Experience"
                  className="w-64 h-64 mx-auto rounded-full transition-transform duration-500 group-hover:scale-105 group-hover:shadow-xl"
                />
                <div className="absolute -bottom-4 -right-4 text-6xl font-bold text-gray-600 transform rotate-12 hidden sm:block opacity-40 transition-opacity duration-300 group-hover:opacity-60">
                  CAKE STRAWBERRY
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Personalize the Experience</h3>
              <p className="text-gray-600 leading-relaxed">
                Add your favorite cake flavors, custom messages, and special touches to make every moment unforgettable.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center group">
              <div className="relative mb-3">
                <img
                  src="/birthday-chocolate-cake-with-candles.jpg"
                  alt="Schedule & Send"
                  className="w-64 h-64 mx-auto rounded-full transition-transform duration-500 group-hover:scale-105 group-hover:shadow-xl"
                />
                <div className="absolute -top-4 -right-4 text-6xl font-bold text-gray-600 transform rotate-45 hidden sm:block opacity-40 transition-opacity duration-300 group-hover:opacity-60">
                  BIRTHDAY CAKE
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Schedule & Send</h3>
              <p className="text-gray-600 leading-relaxed">
                Pick your delivery date and time, and we'll make sure your delicious surprise arrives exactly when you
                want it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="p-3">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-3xl font-bold text-black">What customers are saying</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevReviewSlide}
              className="rounded-full border-pink-500 text-pink-500 hover:bg-pink-50 bg-transparent w-10 h-10 transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextReviewSlide}
              className="rounded-full border-pink-500 text-pink-500 hover:bg-pink-50 bg-transparent w-10 h-10 transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentReviewSlide * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(reviews.length / reviewsPerSlide) }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-w-6xl mx-auto mb-3">
                  {reviews
                    .slice(slideIndex * reviewsPerSlide, (slideIndex + 1) * reviewsPerSlide)
                    .map((testimonial, index) => (
                      <Card
                        key={index}
                        className="p-3 border-0 shadow-sm hover:shadow-xl transition-all duration-500 group hover:-translate-y-1"
                      >
                        <div className="flex items-center mb-3">
                          <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mr-3 transition-transform duration-300 group-hover:scale-110">
                            <span className="text-pink-600 font-bold">{testimonial.name[0]}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">{testimonial.name}</h4>
                            <div className="flex">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-4 h-4 fill-yellow-400 text-yellow-400 transition-transform duration-300 hover:scale-125"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{testimonial.text}</p>
                      </Card>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center mt-3 gap-2">
          {Array.from({ length: Math.ceil(reviews.length / reviewsPerSlide) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentReviewSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                currentReviewSlide === index ? "bg-pink-500 shadow-lg" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="p-3">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-3">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-5xl font-bold text-black mb-3 text-balance">
              Treat Yourself. Celebrate Life with Gundy's Kitchen.
            </h2>
            <p className="text-gray-600 mb-3 text-lg leading-relaxed">
              Whether it's a birthday, anniversary, or just because, our handcrafted cakes make every moment special.
              Order now and taste the difference quality makes.
            </p>
            <Button
              onClick={() => document.getElementById("order-section")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Order Now
            </Button>
          </div>
          <div className="flex-1 group">
            <img
              src="/placeholder-001xn.png"
              alt="Celebration cakes and cupcakes"
              className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-105 group-hover:shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Order Section */}
      <section id="order-section" className="px-3 py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-black text-center mb-4">Place Your Order</h2>

          {/* Order Requirements Card */}
          <div className="max-w-lg mx-auto mb-4">
            <div className="bg-gradient-to-br from-pink-50 to-rose-100 border border-pink-200 rounded-xl p-3 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-lg font-bold text-pink-800 mb-2">Order Must Be Confirmed 2-3 Days in Advance ✅</h3>

              <p className="text-pink-700 font-medium mb-3">📩 Inbox Us for Orders & Details!</p>

              <div className="flex flex-col sm:flex-row gap-2 justify-center mb-3">
                <a
                  href="https://www.facebook.com/gundyskitchen/?locale=ur_PK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  Facebook
                </a>
                <a
                  href="https://wa.me/8801850566733"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  WhatsApp: +8801850566733
                </a>
              </div>

              <p className="text-pink-700 font-medium text-sm">📌 Delivery: All Over Chittagong Town, Bangladesh 🇧🇩</p>
            </div>
          </div>

          {selectedCake && (
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-3 mb-3 max-w-md mx-auto animate-fade-in">
              <h3 className="font-semibold text-pink-800">Selected: {selectedCake.type}</h3>
              <p className="text-pink-600">Price: {selectedCake.price}</p>
            </div>
          )}

          <form onSubmit={handleSubmitOrder}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
              {/* Left Column - Order Information */}
              <div>
                <Card className="p-3 border-0 shadow-lg bg-white h-full hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-2xl font-bold text-black mb-3">Order Information</h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          className="mt-1 transition-all duration-300 focus:shadow-lg focus:scale-105"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="mobile" className="text-sm font-medium text-gray-700">
                          Mobile Number *
                        </Label>
                        <Input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          required
                          className="mt-1 transition-all duration-300 focus:shadow-lg focus:scale-105"
                          placeholder="01XXXXXXXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address" className="text-sm font-medium text-gray-700">
                        Delivery Address *
                      </Label>
                      <Textarea
                        id="address"
                        name="address"
                        required
                        className="mt-1 transition-all duration-300 focus:shadow-lg focus:scale-105"
                        rows={3}
                        placeholder="Enter your complete delivery address"
                      />
                    </div>

                    <div>
                      <Label htmlFor="cake-type" className="text-sm font-medium text-gray-700">
                        Cake Type *
                      </Label>
                      <Input
                        id="cake-type"
                        name="cake-type"
                        type="text"
                        required
                        className="mt-1 transition-all duration-300 focus:shadow-lg focus:scale-105"
                        defaultValue={selectedCake?.type || ""}
                        placeholder="Select cake type from pricing section above"
                        readOnly={!!selectedCake}
                      />
                    </div>

                    <div>
                      <Label htmlFor="design-image" className="text-sm font-medium text-gray-700">
                        Design Reference Image
                      </Label>
                      <div className="mt-1 flex items-center justify-center w-full">
                        <label
                          htmlFor="design-image"
                          className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:scale-105"
                        >
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-gray-500 transition-transform duration-300 hover:scale-110" />
                            <p className="mb-2 text-sm text-gray-500 text-center px-2">
                              <span className="font-semibold">Click to upload</span> design reference
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG or JPEG (MAX. 5MB)</p>
                          </div>
                          <input
                            id="design-image"
                            name="design-image"
                            type="file"
                            className="hidden"
                            accept="image/*"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="special-instructions" className="text-sm font-medium text-gray-700">
                        Special Instructions (Optional)
                      </Label>
                      <Textarea
                        id="special-instructions"
                        name="special-instructions"
                        className="mt-1 transition-all duration-300 focus:shadow-lg focus:scale-105"
                        rows={3}
                        placeholder="Any special requests or delivery instructions..."
                      />
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right Column - Payment Information */}
              <div>
                <Card className="p-3 border-0 shadow-lg bg-white h-full hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-2xl font-bold text-black mb-3">Payment Information</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-lg font-semibold text-blue-800 mb-3">Payment Methods:</p>
                      <div className="space-y-3 text-blue-700">
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-300">
                          <span className="font-medium">bKash</span>
                          <span className="font-mono text-lg">01850566733</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-300">
                          <span className="font-medium">Nagad</span>
                          <span className="font-mono text-lg">01850566733</span>
                        </div>
                      </div>
                      <p className="text-sm text-blue-600 mt-3 p-3 bg-blue-100 rounded-lg">
                        💡 Please send payment to one of the above numbers and upload the transaction screenshot below.
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="transaction-image" className="text-sm font-medium text-gray-700">
                        Transaction Screenshot *
                      </Label>
                      <div className="mt-1 flex items-center justify-center w-full">
                        <label
                          htmlFor="transaction-image"
                          className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:scale-105"
                        >
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-10 h-10 mb-4 text-gray-500 transition-transform duration-300 hover:scale-110" />
                            <p className="mb-2 text-sm text-gray-500 text-center px-2">
                              <span className="font-semibold">Click to upload</span> transaction screenshot
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG or JPEG (MAX. 5MB)</p>
                          </div>
                          <input
                            id="transaction-image"
                            name="transaction-image"
                            type="file"
                            className="hidden"
                            accept="image/*"
                            required
                          />
                        </label>
                      </div>
                    </div>

                    <div className="pt-3">
                      <Button
                        type="submit"
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-full text-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-105"
                      >
                        Submit Order
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white p-3">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src="/favicon.ico"
                  alt="Gundy's Kitchen Logo"
                  className="w-10 h-10 rounded-full transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-2xl font-bold">Gundy's Kitchen</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Delivering incredible moments with handcrafted cakes and treats since 2020.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    Our Cakes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    Custom Orders
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Pre-Configured</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    Birthday Cakes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    Wedding Cakes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    Corporate Gifts
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors duration-300 hover:underline">
                    Seasonal Specials
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Get in Touch</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Call: 01850566733</li>
                <li>Email: gundyafsana@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-3 text-center text-sm text-gray-400">
            <p>&copy; 2024. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
