// Edit konten di sini.
// Foto: simpan sebagai assets/<id>-1.jpg, -2.jpg, -3.jpg (lebar maks. 1200px, di bawah 200KB).
// Array kosong [] atau "" akan tampil sebagai placeholder.
const CATEGORIES = ["Automotive", "Electrical", "Fabrication", "Other Experience"];
const make = (id, cat, title, org, period, summary, overview = "", tasks = [], skills = [], tools = []) =>
  ({ id, cat, title, org, period, summary, overview, tasks, skills, tools });

const EXPERIENCES = [
  make("wf-jaya", 0, "WF Jaya Motor", "WF Jaya Motor", "c. 2021 – 2023", "Industrial internship, then mechanic.",
    "Started as a vocational school intern and continued as a mechanic.", [], ["Motorcycle mechanics"]),
  make("andrew-motor", 0, "Andrew Motor", "Andrew Motor", "2023 – 2024", "Motorcycle mechanic.",
    "Worked as a motorcycle mechanic for more than a year.", [], ["Motorcycle mechanics"]),
  make("420-garage", 0, "420 Garage", "420 Garage (own business)", "Aug 2024 – Present", "Owner and independent motorcycle technician.",
    "A home-based, by-appointment motorcycle workshop.",
    ["Engine repair and performance work", "Motorcycle customization", "Electrical work", "Workshop management"],
    ["Engine repair", "Customization", "Motorcycle electrics", "Workshop management"]),
  make("moto", 0, "Motorcycle Maintenance, Repair & Modification", "", "", "Core mechanical skills and measuring tools.",
    "", [], ["Maintenance", "Repair", "Modification"],
    ["Vernier caliper", "Micrometer", "Dial gauge", "Multimeter", "Hand and power tools", "Special service tools"]),
  make("installation", 1, "Electrical Installation", "", "", "Details to be added."),
  make("dryer", 1, "Electrical Dryer Project", "Partner: Ummada, Cirebon", "2026", "Technician on an automatic electric dryer.",
    "A fully electric automatic drying machine, built over 14 working days.", ["Served as project technician"], ["Electrical systems"]),
  make("ac", 1, "AC Technician", "Sejukin Teknik, Cirebon", "2025 – Present", "Assistant technician for split AC units.",
    "Assisting with split-type air conditioner work.", [], ["Split AC"]),
  make("troubleshooting", 1, "Electrical Troubleshooting & Maintenance", "", "", "Fault finding and upkeep.",
    "", [], ["Troubleshooting", "Maintenance"], ["Multimeter", "Clamp meter"]),
  make("metal", 2, "Metal Fabrication", "", "", "Details to be added.", "", [], ["Metal fabrication"], ["Grinder", "Power tools"]),
  make("welding", 2, "Welding", "", "", "Electric welding work.", "", [], ["Electric welding"], ["Electric welder", "Grinder"]),
  make("skate", 2, "Skateboard Obstacle Fabrication", "", "", "Details to be added."),
  make("custom", 2, "Custom Fabrication Projects", "", "", "Orders from a network of friends."),
  make("shoe", 3, "Shoe Repair", "KickRebels", "2024 – 2025", "Shoe repair work."),
  make("garment", 3, "Sewing & Garment Production", "", "2020 – Present", "Outsourced garment production orders.",
    "Handling garment production orders through contract manufacturing (maklon), not as a sewing operator."),
  make("design", 3, "Design and Other Creative Works", "", "", "Details to be added.")
];
