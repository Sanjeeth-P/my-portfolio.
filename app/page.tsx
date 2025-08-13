"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MapPin, ChevronLeft, ChevronRight, Linkedin, Menu, X, ExternalLink, FileText } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [expandedProject, setExpandedProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: "ASHWA – AUTONOMOUS AGRICULTURAL ROBOT",
      role: "Mechanical & Mechatronics Lead",
      shortDescription:
        "Precision pesticide and weed control robot with waterproof IP64/IP68 enclosures and ROS/Gazebo simulation capabilities.",
      tools: ["SolidWorks", "Fusion 360", "CNC/3D Print", "IP Enclosures", "ROS", "Gazebo", "URDF"],
      description:
        "Developed precision pesticide and weed control robot with waterproof enclosures rated IP64/IP68. Created URDF-compatible simulation model for autonomous navigation testing.",
      challenges: [
        "Designing waterproof, dust-proof enclosures for complex electronics",
        "Ensuring reliable sensor alignment and vibration resistance",
        "Integrating actuator interfaces and wire routing",
        "Creating accurate URDF models for ROS/Gazebo simulation",
      ],
      impact: [
        "Reduced prototyping costs by 13.5%",
        "Improved performance and safety through mechanical-electrical layout optimization",
        "Developed custom motor housings for field conditions",
        "Enabled autonomous navigation testing in simulation environment",
      ],
      image: "/images/ashwa-simulation.png",
      note: "Simulation model shown - used for autonomous navigation testing in Gazebo/ROS. Production design confidential.",
      category: "Robotics",
    },
    {
      id: 2,
      title: "DATA LOGGER CASINGS FOR INDUSTRIAL TRANSPORT",
      role: "Mechanical Designer",
      shortDescription:
        "Rugged enclosures for embedded electronics in real-time cargo tracking with modular PCB integration.",
      tools: ["Fusion 360", "Additive Manufacturing", "DFM"],
      description:
        "Designed rugged enclosures for embedded electronics in real-time cargo tracking systems. Created both external protective housing and internal mounting structures for reliable PCB integration.",
      challenges: [
        "Accommodating compact PCBs in vibration-prone environments",
        "Designing repeatable board mount and cable routing",
        "Ensuring IP-rated sealing and secure fastening",
        "Designing internal mounting posts and cable routing for secure PCB placement",
      ],
      impact: [
        "Delivered multiple enclosure iterations for varying hardware sizes",
        "Optimized CAD models for additive and injection molding",
        "Enabled successful field testing with reliable performance",
        "Developed modular internal layout for various PCB configurations",
      ],
      image: "/images/data-logger-external.png",
      additionalImages: ["/images/data-logger-internal.png"],
      note: "External housing and internal mounting structure shown - specific electronics integration confidential",
      category: "Industrial Design",
    },
    {
      id: 3,
      title: "AUTONOMOUS DELIVERY ROBOT",
      role: "Mechanical Subsystem Designer",
      shortDescription:
        "Mobile delivery robot for gated communities with secure compartment and autonomous parcel drop-off.",
      tools: ["Fusion 360", "Structural Design", "Mechatronic Layout"],
      description:
        "Mobile delivery robot for gated community logistics with autonomous parcel drop-off capabilities. Designed secure compartment with hinged access for package loading and delivery.",
      challenges: [
        "Internal chassis frame supporting load compartment",
        "Motor mount designs and sensor positioning",
        "Shell layout optimization",
        "Designing secure, weather-resistant cargo compartment with reliable access mechanism",
      ],
      impact: [
        "Contributed to functional prototype development",
        "Supported testing and troubleshooting phases",
        "Enabled autonomous delivery in residential spaces",
        "Developed functional compartment design with secure locking and easy access",
      ],
      image: "/images/delivery-robot-closed.png",
      additionalImages: ["/images/delivery-robot-open.png"],
      note: "Conceptual design shown - active deployment details confidential due to privacy policies",
      category: "Robotics",
    },
    {
      id: 4,
      title: "LAPTOP LIGHT ATTACHMENT",
      role: "Product Concept Designer",
      shortDescription:
        "Lightweight, modular lighting accessory for improved webcam video lighting during remote work.",
      tools: ["SolidWorks", "3D Printing", "DFM/DFA"],
      description: "Lightweight, modular lighting accessory for improved webcam video lighting during remote work.",
      challenges: [
        "Universal mounting clip for various screen thicknesses",
        "Heat-safe LED enclosures without glare",
        "Balancing injection mould feasibility with 3D printing",
      ],
      impact: [
        "Designed modular, detachable clip system",
        "Prototyped using PLA and SLA methods",
        "Suitable for small-batch production",
      ],
      image: "/images/laptop-light-main.png",
      note: "Personal project - concept design and prototyping",
      category: "Product Design",
    },
    {
      id: 5,
      title: "PAINT/PLASTER ROBOT",
      role: "Design Engineer",
      shortDescription:
        "Wall-following robot for automated plastering with precision alignment and pressure relief systems.",
      tools: ["Fusion 360", "Material Study", "Load Estimation"],
      description: "Wall-following robot for automated plastering with precision alignment systems.",
      challenges: [
        "Critical nozzle alignment for even cement application",
        "Handling non-Newtonian fluid weight and pressure",
        "Reinforced fixture with pressure relief geometry",
      ],
      impact: [
        "Achieved smoother plastering surfaces",
        "Reduced fixture stress and increased reliability",
        "Contributed to client MVP review",
      ],
      image: "/images/paint-robot-main.png",
      note: "Drawings withheld due to client confidentiality agreement",
      category: "Robotics",
    },
    {
      id: 6,
      title: "OIL SPILL RECOVERY ROBOT",
      role: "Mechanical Integration Lead",
      shortDescription:
        "Marine oil spill collection robot with custom skimmers, achieving 80% recovery rate within £500 budget.",
      tools: ["SolidWorks", "CMM", "GD&T", "ISO 2768"],
      description:
        "Marine oil spill collection robot with custom skimmers, delivered within £500 budget achieving 80% recovery rate.",
      challenges: [
        "Precise skimmer arms and collection plates design",
        "Balancing structural rigidity and weight for floating structure",
        "Efficient flow channelling without pumps",
      ],
      impact: [
        "Achieved ~80% oil recovery in test conditions",
        "Delivered within £500 budget (£300 under budget)",
        "Met all dimensional and performance targets",
      ],
      image: "/images/oil-spill-external.png",
      additionalImages: ["/images/oil-spill-internal.png", "/images/oil-spill-cutaway.png"],
      note: "MSc Group Project 2025 - Academic research project",
      category: "Environmental",
    },
    {
      id: 7,
      title: "FORMULA 1 CAR CONCEPT",
      role: "Personal Project | CAD Designer",
      shortDescription:
        "Conceptual F1 car model focusing on aerodynamic surface modeling and motorsport design principles.",
      tools: ["Fusion 360"],
      description: "Conceptual F1 car model focusing on aerodynamic surface modeling and motorsport design principles.",
      challenges: [
        "Advanced surface modeling for aerodynamic profiles",
        "Symmetric constraints and curvature continuity",
        "Front/rear wing geometry and chassis flow lines",
      ],
      impact: [
        "Enhanced CAD proficiency in aesthetic modeling",
        "Mastered curvature control techniques",
        "Reinforced form-meets-function understanding",
      ],
      image: "/images/f1-car-detailed.png",
      note: "Personal project - conceptual design for skill development",
      category: "Automotive",
    },
  ]

  const skills = [
    "SolidWorks",
    "Fusion 360",
    "Creo",
    "AutoCAD",
    "3D Printing",
    "CNC Machining",
    "DFM/DFA",
    "IP Enclosures",
    "Mechatronics",
    "GD&T",
    "ISO Standards",
    "CMM",
    "ROS/Gazebo",
    "URDF Modeling",
    "MATLAB",
    "ANSYS",
    "Additive Manufacturing",
    "Injection Molding",
    "Material Selection",
    "Structural Analysis",
    "Vibration Analysis",
    "Waterproof Design",
  ]

  const navigation = [
    { name: "About", href: "#hero" },
    { name: "Featured Work", href: "#projects" },
    { name: "Expertise", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ]

  // Separate state for each project's current image index
  const [projectImageIndices, setProjectImageIndices] = useState<{ [key: number]: number }>({})

  const getCurrentImageIndex = (projectId: number) => {
    return projectImageIndices[projectId] || 0
  }

  const setCurrentImageIndex = (projectId: number, index: number) => {
    setProjectImageIndices((prev) => ({
      ...prev,
      [projectId]: index,
    }))
  }

  const nextImage = (projectId: number, totalImages: number) => {
    const currentIndex = getCurrentImageIndex(projectId)
    const nextIndex = (currentIndex + 1) % totalImages
    setCurrentImageIndex(projectId, nextIndex)
  }

  const prevImage = (projectId: number, totalImages: number) => {
    const currentIndex = getCurrentImageIndex(projectId)
    const prevIndex = (currentIndex - 1 + totalImages) % totalImages
    setCurrentImageIndex(projectId, prevIndex)
  }

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  // Track active section for navigation highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "projects", "skills", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-orange-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden shadow-md border-2 border-orange-300">
                <Image
                  src="/images/sanjeeth-headshot.jpeg"
                  alt="Sanjeeth Pisupati - Mechanical Design Engineer"
                  width={40}
                  height={40}
                  className="object-cover object-top w-full h-full"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800">Sanjeeth Pisupati</h1>
                <p className="text-sm text-orange-600">Mechanical Design Engineer</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-orange-600 ${
                    activeSection === item.href.slice(1) ? "text-orange-600" : "text-slate-600"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => scrollToSection("#contact")}
                className="border-orange-300 text-orange-700 hover:bg-orange-50 hover:border-orange-400"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open("https://www.linkedin.com/in/p-s-v-sanjeeth-mithra/", "_blank")}
                className="border-blue-300 text-blue-700 hover:bg-blue-50 hover:border-blue-400"
              >
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md text-slate-600 hover:text-orange-600 hover:bg-orange-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-orange-200/50">
              <div className="flex flex-col space-y-3">
                {navigation.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`text-left px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-orange-600 hover:bg-orange-50 rounded-md ${
                      activeSection === item.href.slice(1) ? "text-orange-600 bg-orange-50" : "text-slate-600"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                <div className="flex space-x-3 px-3 pt-3 border-t border-orange-200/50">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => scrollToSection("#contact")}
                    className="border-orange-300 text-orange-700 hover:bg-orange-50"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open("https://www.linkedin.com/in/p-s-v-sanjeeth-mithra/", "_blank")}
                    className="border-blue-300 text-blue-700 hover:bg-blue-50"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, rgba(249, 115, 22, 0.08) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          ></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="mb-12">
            <Badge
              variant="secondary"
              className="mb-6 bg-white/90 text-orange-700 border-orange-200 shadow-sm px-4 py-2"
            >
              MSc Mechanical Engineering Design | University of Manchester
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-800 mb-8 leading-tight">
              Precision Engineering
              <span className="block bg-gradient-to-r from-orange-600 via-blue-600 to-orange-700 bg-clip-text text-transparent">
                Innovative Solutions
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-12">
              Specialized in autonomous robotics, industrial design, and mechatronic systems. From agricultural robots
              to marine recovery systems, I deliver mechanical solutions that bridge innovation with practical
              engineering excellence.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-slate-600">
            <div className="flex items-center bg-white/80 px-6 py-3 rounded-full shadow-sm border border-orange-100">
              <Mail className="w-5 h-5 mr-3 text-orange-600" />
              <span className="font-medium">pisupatisanjeeth@gmail.com</span>
            </div>
            <div className="flex items-center bg-white/80 px-6 py-3 rounded-full shadow-sm border border-blue-100">
              <MapPin className="w-5 h-5 mr-3 text-blue-600" />
              <span className="font-medium">Manchester, UK</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent"></div>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block p-1 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full mb-6">
              <div className="bg-white px-8 py-3 rounded-full">
                <span className="bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent font-bold text-lg">
                  FEATURED WORK
                </span>
              </div>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Engineering Excellence</h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A showcase of mechanical design innovation across diverse engineering challenges
            </p>
          </div>

          <div className="grid gap-12">
            {projects.map((project, index) => {
              const images = project.additionalImages ? [project.image, ...project.additionalImages] : [project.image]
              const currentIndex = getCurrentImageIndex(project.id)
              const isExpanded = expandedProject === project.id

              return (
                <Card
                  key={project.id}
                  className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/30"
                >
                  <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                    <div className={`relative h-96 ${index % 2 === 1 ? "lg:col-start-2" : ""} group`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-blue-500/5 z-10"></div>

                      <div className="relative h-full">
                        <Image
                          key={`${project.id}-${currentIndex}`}
                          src={images[currentIndex] || "/placeholder.svg"}
                          alt={`${project.title} - ${
                            project.id === 2
                              ? currentIndex === 0
                                ? "External protective housing view"
                                : "Internal PCB mounting structure"
                              : project.id === 3
                                ? currentIndex === 0
                                  ? "Delivery robot in closed configuration"
                                  : "Delivery robot with open cargo compartment"
                                : project.id === 6
                                  ? currentIndex === 0
                                    ? "External view of oil spill recovery mechanism"
                                    : currentIndex === 1
                                      ? "Internal skimmer plate mechanism"
                                      : "Detailed cutaway view of complete recovery system"
                                  : `Engineering design view ${currentIndex + 1}`
                          }`}
                          fill
                          className="object-contain p-6 transition-all duration-300"
                          style={{ objectFit: "contain" }}
                        />

                        {/* Navigation arrows for multiple images */}
                        {images.length > 1 && (
                          <>
                            <button
                              onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                prevImage(project.id, images.length)
                              }}
                              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100 z-20 border border-orange-200"
                              aria-label="Previous image"
                            >
                              <ChevronLeft className="w-6 h-6 text-slate-700" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                nextImage(project.id, images.length)
                              }}
                              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100 z-20 border border-orange-200"
                              aria-label="Next image"
                            >
                              <ChevronRight className="w-6 h-6 text-slate-700" />
                            </button>
                          </>
                        )}

                        {/* Image labels */}
                        {project.id === 2 && (
                          <div className="absolute bottom-4 left-4 bg-white/95 rounded-lg px-4 py-2 text-sm font-medium shadow-sm border border-orange-200">
                            {currentIndex === 0 ? "External Housing" : "Internal Structure"}
                          </div>
                        )}
                        {project.id === 3 && (
                          <div className="absolute bottom-4 left-4 bg-white/95 rounded-lg px-4 py-2 text-sm font-medium shadow-sm border border-orange-200">
                            {currentIndex === 0 ? "Closed Configuration" : "Open Configuration"}
                          </div>
                        )}
                        {project.id === 6 && (
                          <div className="absolute bottom-4 left-4 bg-white/95 rounded-lg px-4 py-2 text-sm font-medium shadow-sm border border-orange-200">
                            {currentIndex === 0
                              ? "External View"
                              : currentIndex === 1
                                ? "Internal Mechanism"
                                : "Cutaway View"}
                          </div>
                        )}

                        {/* Dot indicators */}
                        {images.length > 1 && (
                          <div className="absolute bottom-4 right-4 flex space-x-2 z-20">
                            {images.map((_, i) => (
                              <button
                                key={i}
                                className={`h-3 w-3 rounded-full transition-all duration-200 ${
                                  i === currentIndex ? "bg-orange-600 scale-110" : "bg-white/70 hover:bg-white/90"
                                }`}
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  setCurrentImageIndex(project.id, i)
                                }}
                                aria-label={`View image ${i + 1}`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-8 lg:p-12">
                      <CardHeader className="p-0 mb-8">
                        <div className="flex items-center justify-between mb-4">
                          <Badge variant="outline" className="text-orange-700 border-orange-300 bg-orange-50 px-3 py-1">
                            {project.role}
                          </Badge>
                          <Badge variant="secondary" className="text-slate-600 bg-slate-100 px-3 py-1">
                            {project.category}
                          </Badge>
                        </div>
                        <CardTitle className="text-2xl lg:text-3xl mb-4 text-slate-800 leading-tight">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-lg text-slate-600 leading-relaxed">
                          {project.shortDescription}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="p-0">
                        <div className="mb-8">
                          <h5 className="font-bold text-slate-800 mb-4 text-lg">Tools & Technologies</h5>
                          <div className="flex flex-wrap gap-2">
                            {project.tools.map((tool) => (
                              <Badge
                                key={tool}
                                variant="secondary"
                                className="text-sm bg-gradient-to-r from-orange-100 to-blue-100 text-slate-700 border-orange-200 px-3 py-1"
                              >
                                {tool}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {!isExpanded && (
                          <Button
                            onClick={() => setExpandedProject(project.id)}
                            className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                          >
                            Learn More
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </Button>
                        )}

                        {isExpanded && (
                          <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
                            {project.note && (
                              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                <p className="text-sm text-amber-800 italic">
                                  <span className="font-medium">Note:</span> {project.note}
                                </p>
                              </div>
                            )}

                            <div className="grid md:grid-cols-2 gap-8">
                              <div className="bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-xl border border-red-100">
                                <h5 className="font-bold text-slate-800 mb-4 flex items-center text-lg">
                                  <span className="w-3 h-3 bg-red-500 rounded-full mr-3"></span>
                                  Key Challenges
                                </h5>
                                <ul className="text-slate-600 space-y-3">
                                  {project.challenges.map((challenge, idx) => (
                                    <li key={idx} className="flex items-start">
                                      <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                      <span className="leading-relaxed">{challenge}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100">
                                <h5 className="font-bold text-slate-800 mb-4 flex items-center text-lg">
                                  <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
                                  Impact & Results
                                </h5>
                                <ul className="text-slate-600 space-y-3">
                                  {project.impact.map((impact, idx) => (
                                    <li key={idx} className="flex items-start">
                                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                      <span className="leading-relaxed">{impact}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="flex space-x-4 pt-4">
                              <Button
                                onClick={() => setExpandedProject(null)}
                                variant="outline"
                                className="border-slate-300 text-slate-600 hover:bg-slate-50"
                              >
                                Show Less
                              </Button>
                              <Button
                                variant="outline"
                                className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent"
                                disabled
                              >
                                <FileText className="w-4 h-4 mr-2" />
                                Case Study PDF
                                <span className="text-xs ml-2">(Coming Soon)</span>
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(249, 115, 22, 0.08) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block p-1 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full mb-6">
              <div className="bg-slate-900 px-8 py-3 rounded-full">
                <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent font-bold text-lg">
                  TECHNICAL EXPERTISE
                </span>
              </div>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Engineering Toolkit</h3>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Comprehensive skill set spanning design, manufacturing, and robotics simulation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className={`bg-gradient-to-br ${
                  index % 4 === 0
                    ? "from-orange-500/15 to-red-500/15 border-orange-500/30"
                    : index % 4 === 1
                      ? "from-red-500/15 to-pink-500/15 border-red-500/30"
                      : index % 4 === 2
                        ? "from-pink-500/15 to-purple-500/15 border-pink-500/30"
                        : "from-purple-500/15 to-blue-500/15 border-blue-500/30"
                } p-6 rounded-xl border backdrop-blur-sm hover:shadow-lg hover:scale-105 transition-all duration-300`}
              >
                <span className="text-white font-semibold text-lg">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent"></div>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-blue-50 to-slate-50 relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-orange-400 to-blue-400 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-blue-400 to-orange-400 rounded-full opacity-10 blur-3xl"></div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 lg:p-16 shadow-2xl border border-white/50">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Let's Collaborate</h3>
            <p className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Ready to bring innovative mechanical solutions to your next project? Let's discuss how we can work
              together to create engineering excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-4 text-lg"
              >
                <Mail className="w-6 h-6 mr-3" />
                pisupatisanjeeth@gmail.com
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-orange-300 text-orange-700 hover:bg-gradient-to-r hover:from-orange-500 hover:to-blue-500 hover:text-white hover:border-transparent shadow-lg bg-white/80 px-8 py-4 text-lg"
              >
                <MapPin className="w-6 h-6 mr-3" />
                Manchester, UK
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="w-12 h-12 rounded-full overflow-hidden shadow-lg border-2 border-orange-300">
              <Image
                src="/images/sanjeeth-headshot.jpeg"
                alt="Sanjeeth Pisupati - Mechanical Design Engineer"
                width={48}
                height={48}
                className="object-cover object-top w-full h-full"
              />
            </div>
            <span className="text-2xl font-bold">Sanjeeth Pisupati</span>
          </div>
          <p className="text-orange-200 mb-6 text-lg">
            MSc Mechanical Engineering Design | Precision Engineering Solutions
          </p>
          <p className="text-slate-400">© 2025 Sanjeeth Pisupati. All rights reserved.</p>
          <p className="text-slate-500 text-sm mt-4">
            Note: Some project details are limited due to IP and confidentiality agreements.
          </p>
        </div>
      </footer>
    </div>
  )
}
