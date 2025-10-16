import jsPDF from "jspdf"

export async function generatePortfolioPDF() {
  try {
    // Show loading state
    const loadingToast = document.createElement("div")
    loadingToast.className =
      "fixed top-4 right-4 bg-orange-600 text-white px-6 py-3 rounded-lg shadow-lg z-[200] font-mono"
    loadingToast.textContent = "Generating PDF... Please wait"
    document.body.appendChild(loadingToast)

    const pdf = new jsPDF("p", "mm", "a4")
    const pageWidth = 210
    const pageHeight = 297
    const margin = 20

    // Helper function to add text with word wrap
    const addText = (text: string, x: number, y: number, maxWidth: number, fontSize = 10) => {
      pdf.setFontSize(fontSize)
      const lines = pdf.splitTextToSize(text, maxWidth)
      pdf.text(lines, x, y)
      return y + lines.length * fontSize * 0.35 // Return new Y position
    }

    // Helper function to load and add image
    const addImage = async (imgSrc: string, x: number, y: number, width: number, height: number) => {
      try {
        const img = new Image()
        img.crossOrigin = "anonymous"
        await new Promise((resolve, reject) => {
          img.onload = resolve
          img.onerror = reject
          img.src = imgSrc
        })

        const canvas = document.createElement("canvas")
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.drawImage(img, 0, 0)
          const imgData = canvas.toDataURL("image/png")
          pdf.addImage(imgData, "PNG", x, y, width, height)
        }
      } catch (error) {
        console.error("Error loading image:", error)
      }
    }

    // PAGE 1: COVER PAGE
    pdf.setFillColor(248, 250, 252) // slate-50
    pdf.rect(0, 0, pageWidth, pageHeight, "F")

    // Header with gradient effect (simulated with colors)
    pdf.setFillColor(249, 115, 22) // orange-600
    pdf.rect(0, 0, pageWidth, 80, "F")
    pdf.setFillColor(59, 130, 246, 0.3) // blue-500 with opacity
    pdf.rect(0, 40, pageWidth, 40, "F")

    // Name and title
    pdf.setTextColor(255, 255, 255)
    pdf.setFontSize(32)
    pdf.setFont("helvetica", "bold")
    pdf.text("SANJEETH PISUPATI", pageWidth / 2, 40, { align: "center" })

    pdf.setFontSize(18)
    pdf.setFont("helvetica", "normal")
    pdf.text("Mechanical Design Engineer", pageWidth / 2, 55, { align: "center" })

    pdf.setFontSize(12)
    pdf.text("CAD • Prototyping • Systems Integration", pageWidth / 2, 68, { align: "center" })

    // Education
    pdf.setTextColor(249, 115, 22) // orange-600
    pdf.setFontSize(11)
    pdf.text("MSc Mechanical Engineering Design", pageWidth / 2, 100, { align: "center" })
    pdf.text("University of Manchester", pageWidth / 2, 108, { align: "center" })

    // Profile summary
    pdf.setTextColor(51, 65, 85) // slate-700
    pdf.setFontSize(11)
    const summary = `Specialized in mechanical system design, from concept to prototype. Expert in CAD modeling, structural analysis, and mechatronic integration for robotics, industrial equipment, and precision machinery. Proven track record in delivering cost-effective engineering solutions that meet stringent performance requirements.`
    addText(summary, margin, 130, pageWidth - 2 * margin, 11)

    // Key metrics section
    pdf.setFillColor(30, 41, 59) // slate-800
    pdf.rect(margin, 170, pageWidth - 2 * margin, 50, "F")

    pdf.setTextColor(255, 255, 255)
    pdf.setFontSize(10)
    pdf.setFont("helvetica", "bold")

    const metricsY = 182
    const metricsSpacing = (pageWidth - 2 * margin) / 4

    // Metric 1
    pdf.setFontSize(18)
    pdf.setTextColor(251, 146, 60) // orange-400
    pdf.text("7+", margin + metricsSpacing * 0.5, metricsY, { align: "center" })
    pdf.setFontSize(9)
    pdf.setTextColor(203, 213, 225) // slate-300
    pdf.text("COMPLEX PROJECTS", margin + metricsSpacing * 0.5, metricsY + 8, { align: "center" })
    pdf.setFontSize(8)
    pdf.setTextColor(148, 163, 184) // slate-400
    pdf.text("Delivered", margin + metricsSpacing * 0.5, metricsY + 14, { align: "center" })

    // Metric 2
    pdf.setFontSize(18)
    pdf.setTextColor(96, 165, 250) // blue-400
    pdf.text("IP68", margin + metricsSpacing * 1.5, metricsY, { align: "center" })
    pdf.setFontSize(9)
    pdf.setTextColor(203, 213, 225)
    pdf.text("WATERPROOF RATING", margin + metricsSpacing * 1.5, metricsY + 8, { align: "center" })
    pdf.setFontSize(8)
    pdf.setTextColor(148, 163, 184)
    pdf.text("Achieved", margin + metricsSpacing * 1.5, metricsY + 14, { align: "center" })

    // Metric 3
    pdf.setFontSize(18)
    pdf.setTextColor(251, 146, 60)
    pdf.text("13.5%", margin + metricsSpacing * 2.5, metricsY, { align: "center" })
    pdf.setFontSize(9)
    pdf.setTextColor(203, 213, 225)
    pdf.text("COST REDUCTION", margin + metricsSpacing * 2.5, metricsY + 8, { align: "center" })
    pdf.setFontSize(8)
    pdf.setTextColor(148, 163, 184)
    pdf.text("Through Design", margin + metricsSpacing * 2.5, metricsY + 14, { align: "center" })

    // Metric 4
    pdf.setFontSize(18)
    pdf.setTextColor(96, 165, 250)
    pdf.text("80%", margin + metricsSpacing * 3.5, metricsY, { align: "center" })
    pdf.setFontSize(9)
    pdf.setTextColor(203, 213, 225)
    pdf.text("RECOVERY RATE", margin + metricsSpacing * 3.5, metricsY + 8, { align: "center" })
    pdf.setFontSize(8)
    pdf.setTextColor(148, 163, 184)
    pdf.text("Oil Spill System", margin + metricsSpacing * 3.5, metricsY + 14, { align: "center" })

    // Contact information
    pdf.setTextColor(51, 65, 85)
    pdf.setFontSize(11)
    pdf.setFont("helvetica", "bold")
    pdf.text("CONTACT", pageWidth / 2, 240, { align: "center" })

    pdf.setFont("helvetica", "normal")
    pdf.setFontSize(10)
    pdf.text("Email: pisupatisanjeeth@gmail.com", pageWidth / 2, 250, { align: "center" })
    pdf.text("Location: Manchester, UK", pageWidth / 2, 258, { align: "center" })
    pdf.text("LinkedIn: linkedin.com/in/p-s-v-sanjeeth-mithra", pageWidth / 2, 266, { align: "center" })

    // Footer
    pdf.setFontSize(8)
    pdf.setTextColor(148, 163, 184)
    pdf.text("Engineering Portfolio - 2025", pageWidth / 2, 285, { align: "center" })

    // PROJECT PAGES
    const projects = [
      {
        title: "ASHWA – AUTONOMOUS AGRICULTURAL ROBOT",
        role: "Mechanical & Mechatronics Lead",
        category: "Agricultural Robotics",
        description:
          "Designed and fabricated complete mechanical system for precision pesticide and weed control robot. Developed custom tubular chassis frame, waterproof enclosures rated IP64/IP68, and integrated mechatronic systems for autonomous field operations.",
        tools: ["SolidWorks", "Fusion 360", "Python", "ROS", "Gazebo", "URDF", "CNC/3D Print", "IP Enclosures"],
        challenges: [
          "Designing lightweight yet robust tubular chassis for agricultural terrain",
          "Creating waterproof, dust-proof enclosures (IP64/IP68) for harsh field conditions",
          "Ensuring reliable sensor alignment and vibration resistance during operation",
          "Developing accurate URDF models for ROS/Gazebo simulation and path planning",
        ],
        impact: [
          "Reduced prototyping costs by 13.5% through optimized design iterations",
          "Achieved IP64/IP68 waterproof rating for reliable field deployment",
          "Developed modular chassis design enabling rapid component swapping",
          "Created comprehensive simulation environment for autonomous navigation",
        ],
        images: [
          { src: "/images/ashwa-cad-chassis.png", label: "CAD Chassis Design" },
          { src: "/images/ashwa-navstack-prototype.png", label: "NavStack & SLAM Testing Prototype" },
          { src: "/images/ashwa-ros-simulation.png", label: "Initial ROS Simulation Model" },
          { src: "/images/ashwa-prototype-testing.jpeg", label: "Physical Prototype Testing" },
        ],
      },
      {
        title: "DATA LOGGER CASINGS FOR INDUSTRIAL TRANSPORT",
        role: "Mechanical Designer",
        category: "Industrial Design",
        description:
          "Designed rugged enclosures for embedded electronics in real-time cargo tracking systems. Created both external protective housing and internal mounting structures for reliable PCB integration in vibration-prone environments.",
        tools: ["Fusion 360", "Python", "Additive Manufacturing", "DFM"],
        challenges: [
          "Accommodating compact PCBs in vibration-prone environments",
          "Designing repeatable board mount and cable routing systems",
          "Ensuring IP-rated sealing and secure fastening mechanisms",
          "Creating internal mounting posts for secure PCB placement",
        ],
        impact: [
          "Delivered multiple enclosure iterations for varying hardware sizes",
          "Optimized CAD models for both additive and injection molding",
          "Enabled successful field testing with reliable performance",
          "Developed modular internal layout for various PCB configurations",
        ],
        images: [
          { src: "/images/data-logger-external.png", label: "External Protective Housing" },
          { src: "/images/data-logger-internal.png", label: "Internal PCB Mounting Structure" },
        ],
      },
      {
        title: "AUTONOMOUS DELIVERY ROBOT",
        role: "Mechanical Subsystem Designer",
        category: "Robotics",
        description:
          "Mobile delivery robot for gated community logistics with autonomous parcel drop-off capabilities. Designed secure compartment with hinged access for package loading and delivery in residential environments.",
        tools: ["Fusion 360", "Python", "Structural Design", "Mechatronic Layout"],
        challenges: [
          "Designing internal chassis frame to support load compartment",
          "Creating motor mount designs with optimal sensor positioning",
          "Optimizing shell layout for aerodynamics and aesthetics",
          "Developing secure, weather-resistant cargo compartment with reliable access",
        ],
        impact: [
          "Contributed to successful functional prototype development",
          "Supported comprehensive testing and troubleshooting phases",
          "Enabled autonomous delivery operations in residential spaces",
          "Developed compartment design with secure locking and easy access",
        ],
        images: [
          { src: "/images/delivery-robot-closed.png", label: "Closed Configuration" },
          { src: "/images/delivery-robot-open.png", label: "Open Cargo Compartment" },
        ],
      },
      {
        title: "OIL SPILL RECOVERY ROBOT",
        role: "Mechanical Integration Lead",
        category: "Environmental Engineering",
        description:
          "Marine oil spill collection robot with custom skimmers, delivered within £500 budget achieving 80% recovery rate. Designed precise skimmer arms and collection plates with efficient flow channelling.",
        tools: ["SolidWorks", "CMM", "GD&T", "ISO 2768"],
        challenges: [
          "Designing precise skimmer arms and collection plates",
          "Balancing structural rigidity and weight for floating structure",
          "Creating efficient flow channelling without pumps",
          "Meeting strict budget constraints while maintaining performance",
        ],
        impact: [
          "Achieved ~80% oil recovery rate in test conditions",
          "Delivered within £500 budget (£300 under budget)",
          "Met all dimensional and performance targets",
          "Successful MSc Group Project demonstration in 2025",
        ],
        images: [
          { src: "/images/oil-spill-internal-mechanism.png", label: "Internal Mechanism - Disk Assembly" },
          { src: "/images/oil-spill-3d-view.png", label: "3D View of Complete System" },
          { src: "/images/oil-spill-chassis-cad.png", label: "Chassis CAD Model" },
          { src: "/images/oil-spill-separation-assembly.png", label: "Oil Separation Assembly" },
          { src: "/images/oil-spill-exploded-view.png", label: "Exploded View - All Components" },
        ],
      },
      {
        title: "PAINT/PLASTER ROBOT",
        role: "Design Engineer",
        category: "Construction Robotics",
        description:
          "Wall-following robot for automated plastering with precision alignment systems. Developed critical nozzle alignment for even cement application and reinforced fixtures with pressure relief geometry.",
        tools: ["Fusion 360", "Material Study", "Load Estimation"],
        challenges: [
          "Achieving critical nozzle alignment for even cement application",
          "Handling non-Newtonian fluid weight and pressure",
          "Designing reinforced fixture with pressure relief geometry",
          "Ensuring wall-following accuracy during operation",
        ],
        impact: [
          "Achieved smoother plastering surfaces with consistent quality",
          "Reduced fixture stress and increased reliability",
          "Contributed to successful client MVP review",
          "Enhanced construction automation capabilities",
        ],
        images: [{ src: "/images/paint-robot-main.png", label: "Paint/Plaster Robot System" }],
      },
      {
        title: "LAPTOP LIGHT ATTACHMENT",
        role: "Product Concept Designer",
        category: "Product Design",
        description:
          "Lightweight, modular lighting accessory for improved webcam video lighting during remote work. Designed universal mounting clip system with heat-safe LED enclosures.",
        tools: ["SolidWorks", "3D Printing", "DFM/DFA"],
        challenges: [
          "Creating universal mounting clip for various screen thicknesses",
          "Designing heat-safe LED enclosures without glare",
          "Balancing injection mould feasibility with 3D printing",
          "Ensuring lightweight design without compromising stability",
        ],
        impact: [
          "Designed modular, detachable clip system",
          "Successfully prototyped using PLA and SLA methods",
          "Suitable for small-batch production",
          "Enhanced remote work video conferencing quality",
        ],
        images: [{ src: "/images/laptop-light-main.png", label: "Laptop Light Attachment Design" }],
      },
      {
        title: "FORMULA 1 CAR CONCEPT",
        role: "Personal Project | CAD Designer",
        category: "Automotive Design",
        description:
          "Conceptual F1 car model focusing on aerodynamic surface modeling and motorsport design principles. Developed advanced surface modeling techniques with symmetric constraints and curvature continuity.",
        tools: ["Fusion 360"],
        challenges: [
          "Advanced surface modeling for aerodynamic profiles",
          "Maintaining symmetric constraints and curvature continuity",
          "Designing front/rear wing geometry with optimal airflow",
          "Creating realistic chassis flow lines",
        ],
        impact: [
          "Enhanced CAD proficiency in aesthetic modeling",
          "Mastered advanced curvature control techniques",
          "Reinforced form-meets-function design understanding",
          "Developed skills in motorsport design principles",
        ],
        images: [{ src: "/images/f1-car-detailed.png", label: "F1 Car Concept - Aerodynamic Design" }],
      },
    ]

    for (const project of projects) {
      // First page of the project - Header and first image(s)
      pdf.addPage()

      // Project header with color band
      pdf.setFillColor(249, 115, 22) // orange-600
      pdf.rect(0, 0, pageWidth, 15, "F")

      pdf.setTextColor(255, 255, 255)
      pdf.setFontSize(10)
      pdf.setFont("helvetica", "bold")
      pdf.text(project.category.toUpperCase(), pageWidth / 2, 10, { align: "center" })

      // Project title
      pdf.setTextColor(30, 41, 59) // slate-800
      pdf.setFontSize(16)
      pdf.setFont("helvetica", "bold")
      let yPos = 28
      const titleLines = pdf.splitTextToSize(project.title, pageWidth - 2 * margin)
      pdf.text(titleLines, pageWidth / 2, yPos, { align: "center" })
      yPos += titleLines.length * 6 + 2

      // Role badge
      pdf.setFontSize(9)
      pdf.setFont("helvetica", "normal")
      pdf.setTextColor(194, 65, 12) // orange-700
      pdf.text(project.role, pageWidth / 2, yPos, { align: "center" })
      yPos += 10

      // Description
      pdf.setFontSize(10)
      pdf.setTextColor(51, 65, 85) // slate-700
      pdf.setFont("helvetica", "normal")
      yPos = addText(project.description, margin, yPos, pageWidth - 2 * margin, 10)
      yPos += 8

      // Display images based on count
      const imageCount = project.images.length

      if (imageCount === 1) {
        // Single large image
        const img = project.images[0]
        await addImage(img.src, margin, yPos, pageWidth - 2 * margin, 80)
        pdf.setFontSize(8)
        pdf.setTextColor(100, 116, 139)
        pdf.text(img.label, pageWidth / 2, yPos + 84, { align: "center" })
        yPos += 92
      } else if (imageCount === 2) {
        // Two images side by side
        const imgWidth = (pageWidth - 2 * margin - 5) / 2
        for (let i = 0; i < 2; i++) {
          const img = project.images[i]
          const xPos = i === 0 ? margin : margin + imgWidth + 5
          await addImage(img.src, xPos, yPos, imgWidth, 60)
          pdf.setFontSize(7)
          pdf.setTextColor(100, 116, 139)
          pdf.text(img.label, xPos + imgWidth / 2, yPos + 64, { align: "center" })
        }
        yPos += 72
      } else if (imageCount === 3) {
        // First image full width, then two below side by side
        const img1 = project.images[0]
        await addImage(img1.src, margin, yPos, pageWidth - 2 * margin, 60)
        pdf.setFontSize(8)
        pdf.setTextColor(100, 116, 139)
        pdf.text(img1.label, pageWidth / 2, yPos + 64, { align: "center" })
        yPos += 70

        const imgWidth = (pageWidth - 2 * margin - 5) / 2
        for (let i = 1; i < 3; i++) {
          const img = project.images[i]
          const xPos = i === 1 ? margin : margin + imgWidth + 5
          await addImage(img.src, xPos, yPos, imgWidth, 50)
          pdf.setFontSize(7)
          pdf.setTextColor(100, 116, 139)
          pdf.text(img.label, xPos + imgWidth / 2, yPos + 54, { align: "center" })
        }
        yPos += 62
      } else if (imageCount === 4) {
        // 2x2 grid
        const imgWidth = (pageWidth - 2 * margin - 5) / 2
        const imgHeight = 50

        for (let i = 0; i < 4; i++) {
          const img = project.images[i]
          const row = Math.floor(i / 2)
          const col = i % 2
          const xPos = col === 0 ? margin : margin + imgWidth + 5
          const currentYPos = yPos + row * (imgHeight + 8)

          await addImage(img.src, xPos, currentYPos, imgWidth, imgHeight)
          pdf.setFontSize(7)
          pdf.setTextColor(100, 116, 139)
          pdf.text(img.label, xPos + imgWidth / 2, currentYPos + imgHeight + 4, { align: "center" })
        }
        yPos += imgHeight * 2 + 20
      } else if (imageCount === 5) {
        // First image full width, then two below side by side
        const img1 = project.images[0]
        await addImage(img1.src, margin, yPos, pageWidth - 2 * margin, 60)
        pdf.setFontSize(8)
        pdf.setTextColor(100, 116, 139)
        pdf.text(img1.label, pageWidth / 2, yPos + 64, { align: "center" })
        yPos += 70

        const imgWidth = (pageWidth - 2 * margin - 5) / 2
        for (let i = 1; i < 5; i++) {
          const img = project.images[i]
          const row = Math.floor((i - 1) / 2)
          const col = (i - 1) % 2
          const xPos = col === 0 ? margin : margin + imgWidth + 5
          const currentYPos = yPos + row * (50 + 8)

          await addImage(img.src, xPos, currentYPos, imgWidth, 50)
          pdf.setFontSize(7)
          pdf.setTextColor(100, 116, 139)
          pdf.text(img.label, xPos + imgWidth / 2, currentYPos + 54, { align: "center" })
        }
        yPos += 50 * 2 + 20
      }

      // Check if we need a new page for details
      if (yPos > pageHeight - 80) {
        pdf.addPage()
        yPos = margin

        // Repeat header on new page
        pdf.setFillColor(249, 115, 22)
        pdf.rect(0, 0, pageWidth, 12, "F")
        pdf.setTextColor(255, 255, 255)
        pdf.setFontSize(9)
        pdf.setFont("helvetica", "bold")
        pdf.text(`${project.title} (continued)`, pageWidth / 2, 8, { align: "center" })
        yPos = 20
      }

      // Tools section
      pdf.setFontSize(9)
      pdf.setFont("helvetica", "bold")
      pdf.setTextColor(249, 115, 22) // orange-600
      pdf.text("TOOLS & TECHNOLOGIES", margin, yPos)
      yPos += 5

      pdf.setFont("helvetica", "normal")
      pdf.setFontSize(8)
      pdf.setTextColor(71, 85, 105) // slate-600
      const toolsText = project.tools.join(" • ")
      const toolsLines = pdf.splitTextToSize(toolsText, pageWidth - 2 * margin)
      pdf.text(toolsLines, margin, yPos)
      yPos += toolsLines.length * 3.5 + 5

      // Challenges section
      pdf.setFontSize(9)
      pdf.setFont("helvetica", "bold")
      pdf.setTextColor(249, 115, 22)
      pdf.text("KEY CHALLENGES", margin, yPos)
      yPos += 5

      pdf.setFontSize(8)
      pdf.setFont("helvetica", "normal")
      pdf.setTextColor(71, 85, 105)
      for (const challenge of project.challenges) {
        const challengeLines = pdf.splitTextToSize(`• ${challenge}`, pageWidth - 2 * margin - 5)
        pdf.text(challengeLines, margin + 2, yPos)
        yPos += challengeLines.length * 3.5
      }
      yPos += 3

      // Impact section
      pdf.setFontSize(9)
      pdf.setFont("helvetica", "bold")
      pdf.setTextColor(249, 115, 22)
      pdf.text("IMPACT & RESULTS", margin, yPos)
      yPos += 5

      pdf.setFontSize(8)
      pdf.setFont("helvetica", "normal")
      pdf.setTextColor(71, 85, 105)
      for (const impact of project.impact) {
        const impactLines = pdf.splitTextToSize(`• ${impact}`, pageWidth - 2 * margin - 5)
        pdf.text(impactLines, margin + 2, yPos)
        yPos += impactLines.length * 3.5
      }

      // Page number
      pdf.setFontSize(8)
      pdf.setTextColor(148, 163, 184)
      pdf.text(`Page ${pdf.getCurrentPageInfo().pageNumber}`, pageWidth / 2, pageHeight - 10, { align: "center" })
    }

    // SKILLS PAGE
    pdf.addPage()

    // Header
    pdf.setFillColor(249, 115, 22)
    pdf.rect(0, 0, pageWidth, 15, "F")

    pdf.setTextColor(255, 255, 255)
    pdf.setFontSize(10)
    pdf.setFont("helvetica", "bold")
    pdf.text("TECHNICAL EXPERTISE", pageWidth / 2, 10, { align: "center" })

    // Title
    pdf.setTextColor(30, 41, 59)
    pdf.setFontSize(16)
    pdf.text("Engineering Toolkit", pageWidth / 2, 28, { align: "center" })

    pdf.setFontSize(10)
    pdf.setTextColor(71, 85, 105)
    pdf.setFont("helvetica", "normal")
    pdf.text("Comprehensive skill set spanning design, manufacturing, and robotics simulation", pageWidth / 2, 38, {
      align: "center",
    })

    // Skills organized by category
    const skillCategories = [
      {
        title: "CAD & Design Software",
        skills: ["SolidWorks", "Fusion 360", "AutoCAD", "Creo", "CATIA"],
      },
      {
        title: "Analysis & Simulation",
        skills: [
          "ANSYS",
          "Abaqus",
          "MATLAB",
          "ROS/Gazebo",
          "URDF Modeling",
          "Structural Analysis",
          "Vibration Analysis",
        ],
      },
      {
        title: "Manufacturing & Prototyping",
        skills: [
          "3D Printing",
          "CNC Machining",
          "Additive Manufacturing",
          "Injection Molding",
          "DFM/DFA",
          "Material Selection",
        ],
      },
      {
        title: "Engineering Standards & Tools",
        skills: ["GD&T", "ISO Standards", "CMM", "IP Enclosures", "Waterproof Design", "Mechatronics"],
      },
      {
        title: "Programming & Automation",
        skills: ["Python", "LabVIEW"],
      },
    ]

    let skillYPos = 50

    for (const category of skillCategories) {
      pdf.setFontSize(10)
      pdf.setFont("helvetica", "bold")
      pdf.setTextColor(249, 115, 22)
      pdf.text(category.title, margin, skillYPos)
      skillYPos += 5

      pdf.setFontSize(9)
      pdf.setFont("helvetica", "normal")
      pdf.setTextColor(71, 85, 105)

      // Arrange skills in columns
      const skillsText = category.skills.join(" • ")
      const skillLines = pdf.splitTextToSize(skillsText, pageWidth - 2 * margin)
      pdf.text(skillLines, margin, skillYPos)
      skillYPos += skillLines.length * 4 + 6
    }

    // Page number
    pdf.setFontSize(8)
    pdf.setTextColor(148, 163, 184)
    pdf.text(`Page ${pdf.getCurrentPageInfo().pageNumber}`, pageWidth / 2, pageHeight - 10, { align: "center" })

    // Save the PDF
    pdf.save("Sanjeeth_Pisupati_Portfolio.pdf")

    // Remove loading toast
    document.body.removeChild(loadingToast)

    // Show success message
    const successToast = document.createElement("div")
    successToast.className =
      "fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-[200] font-mono"
    successToast.textContent = "PDF Downloaded Successfully!"
    document.body.appendChild(successToast)
    setTimeout(() => document.body.removeChild(successToast), 3000)
  } catch (error) {
    console.error("Error generating PDF:", error)
    alert("Failed to generate PDF. Please try again.")
  }
}
