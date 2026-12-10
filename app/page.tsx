"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Linkedin,
  Menu,
  X,
  ArrowRight,
  FileText,
  Settings,
  Box,
  Cpu,
  Calculator,
  BarChart3,
  Wrench,
  Cog,
  Layers,
  Ruler,
  Hammer,
} from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const [showPhotoModal, setShowPhotoModal] = useState(false)
  const [showAllImages, setShowAllImages] = useState(false)

  const projects = [
    {
      id: 1,
      title: "ASHWA – AUTONOMOUS AGRICULTURAL ROBOT",
      role: "Mechanical Design Engineer (Concept to Full-Scale Prototype)",
      shortDescription:
        "Precision weed & pest control robot with retrofittable modular platform, custom wheel hub design, and SLAM integration.",
      tools: [
        "SolidWorks",
        "Fusion 360",
        "Python",
        "CNC/3D Print",
        "IP Enclosures",
        "ROS",
        "Gazebo",
        "URDF",
        "Structural Analysis",
        "BLDC Motors",
        "Hall-effect Sensors",
      ],
      description:
        "Developed autonomous agricultural robot for precision-based weed and pest elimination to minimize chemical usage. Responsible for initial concept design and mechanical architecture, creating a retrofittable and modular platform adaptable to different crop row spacings and plant heights. Designed custom wheel hub integrating BLDC motor with tractor tyre for high load-bearing capacity and torque transmission.",
      challenges: [
        "Designing adaptable platform for different crop types and row spacings without fixed geometry constraints",
        "Synchronizing robot velocity (2 m/s) with software latency and actuation response times",
        "Creating custom wheel hub to mate BLDC motor with agricultural tractor tyre for torque transmission",
        "Integrating Hall-effect sensors for precise wheel rotation tracking and odometry",
        "Addressing fit, alignment, and load-path challenges between off-the-shelf agricultural components and custom hardware",
        "Ensuring robust outdoor operation on uneven terrain with variable loads",
      ],
      impact: [
        "Delivered four prototype iterations: concept scale model, drive & sensor evaluation, autonomy test, and full-scale autonomous prototype",
        "Successfully integrated SLAM navigation stack with validated mechanical robustness",
        "Demonstrated feasibility of precision-based agricultural intervention with reduced chemical usage",
        "Created scalable mechanical architecture supporting future crop-specific tooling",
        "Achieved successful autonomous operation with integrated sensing and control systems",
      ],
      image: "/images/ashwa-cad-chassis.png",
      additionalImages: [
        "/images/ashwa-navstack-prototype.png",
        "/images/ashwa-ros-simulation.png",
        "/images/ashwa-prototype-testing.jpeg",
      ],
      imageLabels: [
        "CAD Chassis Design",
        "NavStack & SLAM Testing Prototype",
        "Initial ROS Simulation Model",
        "Physical Prototype Testing",
      ],
      note: "Initial concept design, CAD chassis development, Gazebo simulation model, and physical prototype shown. Full production specifications confidential.",
      category: "Agricultural Robotics",
      linkedInUrl:
        "https://www.linkedin.com/posts/activity-7246536439620911106-43uw?utm_source=share&utm_medium=member_desktop&rcm=ACoAADOywhMBPl2f5mHkmFo9_IWcN8nLx_089BA",
    },
    {
      id: 2,
      title: "AUTONOMOUS OIL SPILL COLLECTION ROBOT",
      role: "Mechanical Design, CAD, Assembly & Integration (Group Design Project)",
      shortDescription:
        "Low-cost deployable water surface robot with stable flotation, serviceable design, and efficient oil collection within 0.8m³ envelope.",
      tools: ["SolidWorks", "FEA", "CFD", "CMM", "GD&T", "ISO 2768", "DFM/DFA"],
      description:
        "Designed and prototyped low-cost oil spill collection robot for water surface deployment within strict physical (0.8m x 0.8m x 0.8m) and financial (£800) constraints. Developed overall CAD architecture with careful mechanical layout to maintain centre of mass and centre of buoyancy alignment. Performed hands-on assembly, fit checks, and workshop integration with comprehensive design-for-assembly considerations.",
      challenges: [
        "Packaging propulsion system, skimming mechanism, electronics, and oil storage within fixed 0.8m cubic envelope",
        "Maintaining stable flotation and controlled trim under varying oil collection loads",
        "Ensuring resistance to water ingress and environmental exposure for marine operation",
        "Addressing tolerance stack-up, sealing strategies, and service access through iterative prototyping",
        "Coordinating with workshop technicians during fabrication and final build stages",
        "Delivering functional system within £800 total project budget constraint",
      ],
      impact: [
        "Achieved ~80% oil recovery rate in functional testing",
        "Delivered complete prototype within £800 budget (£300 under budget)",
        "Validated design through buoyancy testing, stability analysis, and functional skimmer trials",
        "Successfully integrated FEA and CFD structural/hydrodynamic analysis at system level",
        "Provided valuable insights into marine-oriented mechanical design and manufacturability",
      ],
      image: "/images/oil-spill-internal-mechanism.png",
      additionalImages: [
        "/images/oil-spill-3d-view.png",
        "/images/oil-spill-chassis-cad.png",
        "/images/oil-spill-separation-assembly.png",
        "/images/oil-spill-exploded-view.png",
      ],
      imageLabels: [
        "Internal Mechanism - Disk Assembly",
        "3D View of Complete System",
        "Chassis CAD Model",
        "Oil Separation Assembly with Rotating Disks",
        "Exploded View - All Components",
      ],
      note: "MSc Group Project 2025 - Academic research project. Design decisions documented in formal group design report.",
      category: "Environmental",
      linkedInUrl:
        "https://www.linkedin.com/posts/activity-7380661245814820864-GguU?utm_source=share&utm_medium=member_desktop&rcm=ACoAADOywhMBPl2f5mHkmFo9_IWcN8nLx_089BA",
    },
    {
      id: 3,
      title: "SMART GYM ENTRY & MONITORING DEVICE",
      role: "Mechanical Enclosure Design & Integration",
      shortDescription:
        "Compact enclosure housing Arduino Uno, display unit, and wiring interfaces for gym access control system.",
      tools: ["Fusion 360", "3D Printing", "DFM/DFA", "Electronics Integration"],
      description:
        "Designed compact mechanical enclosure to house Arduino Uno, integrated display unit, and wiring interfaces for gym access and monitoring system. Created casing with dedicated internal mounting features for secure PCB and screen placement while ensuring clear routing for power and door-control wiring.",
      challenges: [
        "Achieving compact form factor while accommodating all electronic components",
        "Designing clear routing paths for power and door-control wiring without interference",
        "Integrating display without compromising accessibility or visual clarity",
        "Ensuring proper strain relief for external connections",
        "Considering serviceability and ease of installation in commercial gym environment",
      ],
      impact: [
        "Delivered functional enclosure with organized internal component mounting",
        "Enabled reliable gym access control system deployment",
        "Provided serviceable design for maintenance and troubleshooting",
        "Successfully integrated electronics with proper cable management and strain relief",
      ],
      image: "/images/gym-device-front.png",
      additionalImages: ["/images/gym-device-side.png"],
      imageLabels: ["Front View - Mounting Points", "Side View - Handle Detail"],
      note: "Commercial deployment - detailed system specifications confidential",
      category: "Industrial Design",
    },
    {
      id: 4,
      title: "LOGISTICS TRACKING MODULE",
      role: "Product Development & Mechanical Design (Part-Time Freelance)",
      shortDescription:
        "Ruggedized GPS tracking device with IP67 sealing, thermal management, and modular mounting for commercial logistics fleets.",
      tools: ["SolidWorks", "3D Printing", "IP Rating Design", "Thermal Simulation"],
      description:
        "Designed robust enclosure for GPS-based tracking device deployed across multiple commercial vehicle fleets. Developed sealing strategy achieving IP67 rating to protect sensitive GPS and cellular communication electronics from dust and water ingress. Created thermal management solution to prevent overheating in enclosed vehicle environments, and designed versatile mounting system compatible with various vehicle types.",
      challenges: [
        "Achieving IP67 dust and water protection for outdoor vehicle deployment",
        "Managing internal heat buildup from GPS and cellular modules in sealed enclosure",
        "Designing universal mounting system for diverse vehicle types and mounting locations",
        "Maintaining compact form factor while accommodating necessary electronics and antenna",
        "Balancing cost constraints with durability requirements for commercial deployment",
      ],
      impact: [
        "Achieved IP67 rating verified through standardized testing protocols",
        "Successfully managed thermal performance preventing device overheating in field conditions",
        "Created mounting system deployed across different vehicle types in client fleet",
        "Delivered cost-effective solution meeting commercial deployment requirements",
      ],
      image: "/images/logistics-exterior.png",
      additionalImages: ["/images/logistics-top-view.png", "/images/logistics-interior.png"],
      imageLabels: [
        "Exterior View - Ruggedized Housing",
        "Top View - Internal Layout",
        "Interior View - Mounting Features",
      ],
      note: "Client confidentiality prevents sharing of actual product images and detailed specifications.",
      category: "IoT Device",
    },
    // The Wearable Medical Device Housing project (id: 5) has been removed.
    {
      id: 6,
      title: "AUTONOMOUS DELIVERY ROBOT",
      role: "Mechanical Subsystem Designer",
      shortDescription:
        "Mobile delivery robot for gated communities with secure compartment and autonomous parcel drop-off.",
      tools: ["Fusion 360", "Python", "Structural Design", "Mechatronic Layout"],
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
      image: "/images/delivery-robot-closed-config.png",
      additionalImages: ["/images/delivery-robot-open-config.png"],
      imageLabels: ["Closed Configuration - Concept Model", "Open Configuration"],
      note: "Conceptual design shown - active deployment details confidential due to privacy policies",
      category: "Robotics",
    },
    {
      id: 7,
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
      image: "/images/laptop-light-rendered.png",
      additionalImages: [],
      imageLabels: ["Laptop Light - Rendered Design"],
      note: "Personal project - concept design and prototyping",
      category: "Product Design",
    },
    {
      id: 8,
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
      image: "/images/paintbot.png",
      additionalImages: [],
      imageLabels: ["Paint/Plaster Robot System"],
      note: "Drawings withheld due to client confidentiality agreement",
      category: "Robotics",
    },
    {
      id: 9,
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
      image: "/images/f1-overview.png",
      additionalImages: ["/images/f1-side.jpg", "/images/f1-front-top.jpg", "/images/f1-floor.jpg"],
      imageLabels: ["Overview - 3D Perspective", "Side Profile View", "Front Top View", "Floor/Underside View"],
      note: "Personal project - conceptual design for skill development",
      category: "Automotive",
    },
  ]

  // Prioritized skills with logos first, then others
  const skillsWithLogos = [
    "SolidWorks",
    "Fusion 360",
    "AutoCAD",
    "MATLAB",
    "ANSYS",
    "Abaqus",
    "Python",
    "ROS/Gazebo",
    "Creo",
    "CATIA",
    "LabVIEW",
  ]

  const otherSkills = [
    "3D Printing",
    "CNC Machining",
    "DFM/DFA",
    "IP Enclosures",
    "Mechatronics",
    "GD&T",
    "ISO Standards",
    "CMM",
    "URDF Modeling",
    "Additive Manufacturing",
    "Injection Molding",
    "Material Selection",
    "Structural Analysis",
    "Vibration Analysis",
    "Waterproof Design",
    "FEA",
    "CFD",
    "Electronics Integration",
    "Ergonomic Analysis",
    "User Testing",
    "BLDC Motors",
    "Hall-effect Sensors",
    "IP Rating Design", // Added from updates
    "Thermal Simulation", // Added from updates
  ]

  const skills = [...skillsWithLogos, ...otherSkills]

  const navigation = [
    { name: "Engineer Profile", href: "#hero" },
    { name: "Design Portfolio", href: "#projects" },
    { name: "Technical Skills", href: "#skills" },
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

  const getSoftwareIcon = (tool: string) => {
    const logoMap: { [key: string]: string } = {
      SolidWorks: "/images/logos/solidworks-logo.png",
      "Fusion 360": "/images/logos/fusion360-logo.png",
      AutoCAD: "/images/logos/autocad-logo.png",
      MATLAB: "/images/logos/matlab-logo.png",
      ANSYS: "/images/logos/ansys-logo.png",
      Abaqus: "/images/logos/abaqus-logo.png",
      Python: "/images/logos/python-logo.png",
      "ROS/Gazebo": "/images/logos/ros-logo.png",
      Creo: "/images/logos/creo-logo.png",
      CATIA: "/images/logos/catia-logo.png",
      LabVIEW: "/images/logos/labview-logo.png",
    }

    const iconMap: { [key: string]: any } = {
      "3D Printing": Box,
      "CNC Machining": Cog,
      "DFM/DFA": Wrench,
      "IP Enclosures": Settings,
      Mechatronics: Cpu,
      "GD&T": Ruler,
      "ISO Standards": FileText,
      CMM: Ruler,
      "URDF Modeling": Box,
      "Additive Manufacturing": Layers,
      "Injection Molding": Hammer,
      "Material Selection": Settings,
      "Structural Analysis": BarChart3,
      "Vibration Analysis": BarChart3,
      "Waterproof Design": Settings,
      "Load Estimation": Calculator,
      "Material Study": BarChart3,
      FEA: BarChart3,
      CFD: BarChart3,
      "Electronics Integration": Settings,
      "Ergonomic Analysis": Ruler,
      "User Testing": Settings,
      "BLDC Motors": Cpu,
      "Hall-effect Sensors": Cpu,
      "IP Rating Design": Settings, // Added from updates
      "Thermal Simulation": BarChart3, // Added from updates
    }

    return { logo: logoMap[tool], icon: iconMap[tool] || Wrench }
  }

  const isVideo = (src: string) => {
    return src.endsWith(".mp4") || src.endsWith(".webm") || src.endsWith(".mov")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50 font-mono">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-orange-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <button
                onClick={() => setShowPhotoModal(true)}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden shadow-md border-2 border-orange-300 hover:border-orange-400 transition-colors cursor-pointer flex-shrink-0"
              >
                <Image
                  src="/images/sanjeeth-headshot.jpeg"
                  alt="Sanjeeth Pisupati - Mechanical Design Engineer"
                  width={40}
                  height={40}
                  className="object-cover object-top w-full h-full"
                />
              </button>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base lg:text-lg font-bold text-slate-800 truncate">Sanjeeth Pisupati</h1>
                <p className="text-xs sm:text-sm text-orange-600 truncate">Mechanical Design Engineer</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`text-xs lg:text-sm font-medium transition-colors duration-200 hover:text-orange-600 whitespace-nowrap ${
                    activeSection === item.href.slice(1) ? "text-orange-600" : "text-slate-600"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Action Buttons - Desktop */}
            <div className="hidden lg:flex items-center space-x-2 xl:space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => scrollToSection("#contact")}
                className="border-orange-300 text-orange-700 hover:bg-orange-50 hover:border-orange-400 text-xs"
              >
                <Mail className="w-3 h-3 xl:w-4 xl:h-4 mr-1 xl:mr-2" />
                <span className="hidden xl:inline">Contact</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open("https://www.linkedin.com/in/p-s-v-sanjeeth-mithra/", "_blank")}
                className="border-blue-300 text-blue-700 hover:bg-blue-50 hover:border-blue-400 text-xs"
              >
                <Linkedin className="w-3 h-3 xl:w-4 xl:h-4 mr-1 xl:mr-2" />
                <span className="hidden xl:inline">LinkedIn</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md text-slate-600 hover:text-orange-600 hover:bg-orange-50 touch-manipulation"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 border-t border-orange-200/50">
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`text-left px-3 py-3 text-sm font-medium transition-colors duration-200 hover:text-orange-600 hover:bg-orange-50 rounded-md touch-manipulation ${
                      activeSection === item.href.slice(1) ? "text-orange-600 bg-orange-50" : "text-slate-600"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                <div className="flex flex-col space-y-2 px-3 pt-2 border-t border-orange-200/50">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => scrollToSection("#contact")}
                    className="border-orange-300 text-orange-700 hover:bg-orange-50 w-full justify-start"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open("https://www.linkedin.com/in/p-s-v-sanjeeth-mithra/", "_blank")}
                    className="border-blue-300 text-blue-700 hover:bg-blue-50 w-full justify-start"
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

      {/* Main Portfolio Content */}
      <div id="portfolio-content">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative pt-20 sm:pt-24 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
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
            <div className="mb-8 sm:mb-12">
              <Badge
                variant="secondary"
                className="mb-4 sm:mb-6 bg-white/90 text-orange-700 border-orange-200 shadow-sm px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm"
              >
                MSc Mechanical Engineering Design | University of Manchester
              </Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-6 sm:mb-8 leading-tight px-4">
                Mechanical Design Engineer
                <span className="block bg-gradient-to-r from-orange-600 via-blue-600 to-orange-700 bg-clip-text text-transparent">
                  CAD • Prototyping • Systems Integration
                </span>
              </h2>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8 sm:mb-12 px-4">
                Specialized in mechanical system design, from concept to prototype. Expert in CAD modeling, structural
                analysis, and mechatronic integration for robotics, industrial equipment, and precision machinery.
                Proven track record in delivering cost-effective engineering solutions that meet stringent performance
                requirements.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-6 lg:space-x-8 text-slate-600 px-4">
              <div className="flex items-center bg-white/80 px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-sm border border-orange-100 w-full sm:w-auto justify-center">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-orange-600 flex-shrink-0" />
                <span className="font-medium text-xs sm:text-sm md:text-base truncate">pisupatisanjeeth@gmail.com</span>
              </div>
              <div className="flex items-center bg-white/80 px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-sm border border-blue-100 w-full sm:w-auto justify-center">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-blue-600 flex-shrink-0" />
                <span className="font-medium text-xs sm:text-sm md:text-base">Manchester, UK</span>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Capabilities Banner */}
        <section className="py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-800 to-slate-900">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center">
              <div className="text-white">
                <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1 sm:mb-2">7+</div>
                <div className="text-xs sm:text-sm uppercase tracking-wide text-slate-300">Complex Projects</div>
                <div className="text-xs text-slate-400">Delivered</div>
              </div>
              <div className="text-white">
                <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1 sm:mb-2">IP67</div>
                <div className="text-xs sm:text-sm uppercase tracking-wide text-slate-300">Waterproof Rating</div>
                <div className="text-xs text-slate-400">Achieved</div>
              </div>
              <div className="text-white">
                <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1 sm:mb-2">13.5%</div>
                <div className="text-xs sm:text-sm uppercase tracking-wide text-slate-300">Cost Reduction</div>
                <div className="text-xs text-slate-400">Through Design</div>
              </div>
              <div className="text-white">
                <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1 sm:mb-2">80%</div>
                <div className="text-xs sm:text-sm uppercase tracking-wide text-slate-300">Recovery Rate</div>
                <div className="text-xs text-slate-400">Oil Spill System</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent"></div>

        {/* Projects Section */}
        <section id="projects" className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20">
              <div className="inline-block p-1 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full mb-4 sm:mb-6">
                <div className="bg-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full">
                  <span className="bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent font-bold text-sm sm:text-base lg:text-lg">
                    FEATURED WORK
                  </span>
                </div>
              </div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 sm:mb-6 px-4">
                Engineering Excellence
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto px-4">
                A showcase of mechanical design innovation across diverse engineering challenges
              </p>
              <div className="mt-6 sm:mt-8 px-4">
                <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-lg p-4 sm:p-6">
                  <p className="text-sm sm:text-base text-slate-600 text-center leading-relaxed">
                    <span className="font-semibold text-slate-700">Note:</span> The images shown are initial concept
                    sketches or samples of work I'm permitted to share publicly. Due to intellectual property agreements
                    with my previous employers, detailed design files and comprehensive product images cannot be
                    displayed.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-8 sm:gap-10 lg:gap-12">
              {projects.map((project, index) => {
                const images = project.additionalImages ? [project.image, ...project.additionalImages] : [project.image]
                const currentIndex = getCurrentImageIndex(project.id)
                const isExpanded = expandedProject === project.id

                return (
                  <Card
                    key={project.id}
                    className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/30"
                  >
                    <div
                      className={`grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                    >
                      <div className={`relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                        {/* Show all images when expanded or showAllImages is true */}
                        {(isExpanded || showAllImages) && images.length > 1 ? (
                          <div className="p-4 sm:p-6 space-y-4">
                            {images.map((imgSrc, idx) => (
                              <div key={idx} className="relative group">
                                <div className="relative h-64 sm:h-80 bg-gradient-to-br from-orange-500/5 to-blue-500/5 rounded-lg overflow-hidden">
                                  <Image
                                    key={`image-${project.id}-${idx}`}
                                    src={imgSrc || "/placeholder.svg"}
                                    alt={`${project.title} - ${project.imageLabels?.[idx] || `View ${idx + 1}`}`}
                                    fill
                                    className="object-contain p-4"
                                    style={{ objectFit: "contain" }}
                                  />
                                </div>
                                {project.imageLabels && project.imageLabels[idx] && (
                                  <div className="mt-2 text-center">
                                    <span className="inline-block bg-white/95 rounded-lg px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium shadow-sm border border-orange-200">
                                      {project.imageLabels[idx]}
                                    </span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="relative h-64 sm:h-80 md:h-96 group">
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-blue-500/5 z-10"></div>

                            <div className="relative h-full">
                              <Image
                                key={`image-${project.id}-${currentIndex}`}
                                src={images[currentIndex] || "/placeholder.svg"}
                                alt={`${project.title} - ${project.imageLabels?.[currentIndex] || `View ${currentIndex + 1}`}`}
                                fill
                                className="object-contain p-4 sm:p-6 transition-all duration-300"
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
                                    className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white rounded-full p-2 sm:p-3 shadow-lg transition-all duration-200 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 z-20 border border-orange-200 touch-manipulation"
                                    aria-label="Previous image"
                                  >
                                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700" />
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.preventDefault()
                                      e.stopPropagation()
                                      nextImage(project.id, images.length)
                                    }}
                                    className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/95 hover:bg-white rounded-full p-2 sm:p-3 shadow-lg transition-all duration-200 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 z-20 border border-orange-200 touch-manipulation"
                                    aria-label="Next image"
                                  >
                                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700" />
                                  </button>
                                </>
                              )}

                              {/* Image labels */}
                              {project.imageLabels && project.imageLabels[currentIndex] && (
                                <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 bg-white/95 rounded-lg px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium shadow-sm border border-orange-200">
                                  {project.imageLabels[currentIndex]}
                                </div>
                              )}

                              {/* Dot indicators */}
                              {images.length > 1 && (
                                <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 flex space-x-1.5 sm:space-x-2 z-20">
                                  {images.map((_, i) => (
                                    <button
                                      key={`dot-${i}`}
                                      className={`h-2 w-2 sm:h-3 sm:w-3 rounded-full transition-all duration-200 touch-manipulation ${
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
                        )}
                      </div>

                      <div className="p-6 sm:p-8 lg:p-12">
                        <CardHeader className="p-0 mb-6 sm:mb-8">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 gap-2">
                            <Badge
                              variant="outline"
                              className="text-orange-700 border-orange-300 bg-orange-50 px-2 sm:px-3 py-1 text-xs sm:text-sm w-fit"
                            >
                              {project.role}
                            </Badge>
                            <Badge
                              variant="secondary"
                              className="text-slate-600 bg-slate-100 px-2 sm:px-3 py-1 text-xs sm:text-sm w-fit"
                            >
                              {project.category}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl sm:text-2xl lg:text-3xl mb-3 sm:mb-4 text-slate-800 leading-tight">
                            {project.title}
                          </CardTitle>
                          <CardDescription className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
                            {project.shortDescription}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="p-0">
                          <div className="mb-6 sm:mb-8">
                            <h5 className="font-bold text-slate-800 mb-3 sm:mb-4 text-base sm:text-lg">
                              Tools & Technologies
                            </h5>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                              {project.tools.map((tool) => {
                                const { logo, icon: IconComponent } = getSoftwareIcon(tool)
                                return (
                                  <Badge
                                    key={tool}
                                    variant="secondary"
                                    className="text-xs sm:text-sm bg-gradient-to-r from-orange-100 to-blue-100 text-slate-700 border-orange-200 px-2 sm:px-3 py-1 flex items-center gap-1.5 sm:gap-2"
                                  >
                                    {logo ? (
                                      <Image
                                        src={logo || "/placeholder.svg"}
                                        alt={`${tool} logo`}
                                        width={16}
                                        height={16}
                                        className="w-3 h-3 sm:w-4 sm:h-4 object-contain"
                                      />
                                    ) : (
                                      <IconComponent className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                    )}
                                    {tool}
                                  </Badge>
                                )
                              })}
                            </div>
                          </div>

                          {!isExpanded && (
                            <Button
                              onClick={() => setExpandedProject(project.id)}
                              className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
                            >
                              Learn More
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          )}

                          {isExpanded && (
                            <div className="space-y-6 sm:space-y-8 animate-in slide-in-from-top-4 duration-500">
                              {project.note && (
                                <div className="p-3 sm:p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                  <p className="text-xs sm:text-sm text-amber-800 italic">
                                    <span className="font-medium">Note:</span> {project.note}
                                  </p>
                                </div>
                              )}

                              <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                                <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 sm:p-6 rounded-xl border border-red-100">
                                  <h5 className="font-bold text-slate-800 mb-3 sm:mb-4 flex items-center text-base sm:text-lg">
                                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full mr-2 sm:mr-3"></span>
                                    Key Challenges
                                  </h5>
                                  <ul className="text-slate-600 space-y-2 sm:space-y-3">
                                    {project.challenges.map((challenge, idx) => (
                                      <li key={idx} className="flex items-start text-xs sm:text-sm">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500 rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0"></span>
                                        <span className="leading-relaxed">{challenge}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 sm:p-6 rounded-xl border border-green-100">
                                  <h5 className="font-bold text-slate-800 mb-3 sm:mb-4 flex items-center text-base sm:text-lg">
                                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full mr-2 sm:mr-3"></span>
                                    Impact & Results
                                  </h5>
                                  <ul className="text-slate-600 space-y-2 sm:space-y-3">
                                    {project.impact.map((impact, idx) => (
                                      <li key={idx} className="flex items-start text-xs sm:text-sm">
                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0"></span>
                                        <span className="leading-relaxed">{impact}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {/* Buttons: Show Less, Case Study PDF, LinkedIn */}
                              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                                <Button
                                  onClick={() => setExpandedProject(null)}
                                  variant="outline"
                                  className="border-slate-300 text-slate-600 hover:bg-slate-50 w-full sm:w-auto"
                                >
                                  Show Less
                                </Button>
                                <Button
                                  variant="outline"
                                  className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent w-full sm:w-auto"
                                  disabled
                                >
                                  <FileText className="w-4 h-4 mr-2" />
                                  Case Study PDF
                                  <span className="text-xs ml-2">(Coming Soon)</span>
                                </Button>
                                {project.linkedInUrl && (
                                  <Button
                                    variant="outline"
                                    onClick={() => window.open(project.linkedInUrl, "_blank")}
                                    className="border-blue-300 text-blue-700 hover:bg-blue-50 bg-transparent w-full sm:w-auto"
                                  >
                                    <Linkedin className="w-4 h-4 mr-2" />
                                    View on LinkedIn
                                  </Button>
                                )}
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

            {/* Toggle button for showing all images */}
            <div className="text-center mt-8 sm:mt-10 lg:mt-12">
              <Button
                onClick={() => setShowAllImages(!showAllImages)}
                className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                {showAllImages ? "Show Single Images" : "Show All Images"}
              </Button>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>

        {/* Skills Section */}
        <section
          id="skills"
          className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 relative overflow-hidden"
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
            <div className="text-center mb-10 sm:mb-12 lg:mb-16">
              <div className="inline-block p-1 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full mb-4 sm:mb-6">
                <div className="bg-slate-900 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full">
                  <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent font-bold text-sm sm:text-base lg:text-lg">
                    TECHNICAL EXPERTISE
                  </span>
                </div>
              </div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 px-4">
                Engineering Toolkit
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-4">
                Comprehensive skill set spanning design, manufacturing, and robotics simulation
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {skills.map((skill, index) => {
                const { logo, icon: IconComponent } = getSoftwareIcon(skill)
                return (
                  <div
                    key={skill}
                    className={`bg-gradient-to-br ${
                      index % 4 === 0
                        ? "from-orange-500/15 to-red-500/15 border-orange-500/30"
                        : index % 4 === 1
                          ? "from-red-500/15 to-pink-500/15 border-red-500/30"
                          : index % 4 === 2
                            ? "from-pink-500/15 to-purple-500/15 border-pink-500/30"
                            : "from-purple-500/15 to-blue-500/15"
                    } p-4 sm:p-5 lg:p-6 rounded-xl border backdrop-blur-sm hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center space-x-2 sm:space-x-3`}
                  >
                    {logo ? (
                      <Image
                        src={logo || "/placeholder.svg"}
                        alt={`${skill} logo`}
                        width={24}
                        height={24}
                        className="w-5 h-5 sm:w-6 sm:h-6 object-contain flex-shrink-0"
                      />
                    ) : (
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-white/80 flex-shrink-0" />
                    )}
                    <span className="text-white font-semibold text-sm sm:text-base lg:text-lg">{skill}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent"></div>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-blue-50 to-slate-50 relative overflow-hidden"
        >
          {/* Background Elements */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-orange-400 to-blue-400 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-blue-400 to-orange-400 rounded-full opacity-10 blur-3xl"></div>

          <div className="relative max-w-5xl mx-auto text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border border-white/50">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 sm:mb-6 px-4">
                Let's Collaborate
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-slate-600 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
                Ready to bring innovative mechanical solutions to your next project? Let's discuss how we can work
                together to create engineering excellence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto"
                >
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                  <span className="truncate">pisupatisanjeeth@gmail.com</span>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-orange-300 text-orange-700 hover:bg-gradient-to-r hover:from-orange-500 hover:to-blue-500 hover:text-white hover:border-transparent shadow-lg bg-white/80 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto"
                >
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                  Manchester, UK
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <button
              onClick={() => setShowPhotoModal(true)}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shadow-lg border-2 border-orange-300 hover:border-orange-400 transition-colors cursor-pointer mb-3 sm:mb-4 touch-manipulation"
            >
              <Image
                src="/images/sanjeeth-headshot.jpeg"
                alt="Sanjeeth Pisupati - Mechanical Design Engineer"
                width={48}
                height={48}
                className="object-cover object-top w-full h-full"
              />
            </button>
            <span className="text-xl sm:text-2xl font-bold block mb-2">Sanjeeth Pisupati</span>
            <p className="text-orange-200 mb-4 sm:mb-6 text-base sm:text-lg px-4">
              MSc Mechanical Engineering Design | Precision Engineering Solutions
            </p>
            <p className="text-slate-400 text-sm sm:text-base">© 2025 Sanjeeth Pisupati. All rights reserved.</p>
            <p className="text-slate-500 text-xs sm:text-sm mt-3 sm:mt-4 px-4">
              Note: Some project details are limited due to IP and confidentiality agreements.
            </p>
          </div>
        </footer>
      </div>

      {/* Photo Modal */}
      {showPhotoModal && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setShowPhotoModal(false)}
        >
          <div
            className="relative bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPhotoModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors touch-manipulation"
              aria-label="Close photo"
            >
              <X className="w-4 h-4 text-slate-600" />
            </button>

            <div className="text-center">
              <div className="w-48 h-48 sm:w-64 sm:h-64 mx-auto rounded-2xl overflow-hidden shadow-lg mb-4">
                <Image
                  src="/images/sanjeeth-headshot.jpeg"
                  alt="Sanjeeth Pisupati - Mechanical Design Engineer"
                  width={256}
                  height={256}
                  className="object-cover object-top w-full h-full"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2">Sanjeeth Pisupati</h3>
              <p className="text-orange-600 font-medium mb-4">Mechanical Design Engineer</p>
              <p className="text-sm text-slate-600">
                MSc Mechanical Engineering Design
                <br />
                University of Manchester
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
