import { type IPOData } from "../types";

export const IPO_DATA: IPOData[] = [
  {
    id: 1,
    company: "FRACTAL ANALYTICS",
    symbol: "FRACTAL",
    logo: (
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/FractalAnalytics-new-logo.png/250px-FractalAnalytics-new-logo.png" 
        alt="Fractal Logo" 
        className="w-full h-full object-contain mix-blend-multiply p-1"
      />
    ),
    logoBg: "bg-indigo-50",
    openDate: "2026-02-06T10:00:00",
    closeDate: "2026-02-10T17:00:00",
    allotmentDate: "2026-02-11T18:00:00",
    refundDate: "2026-02-12T10:00:00",
    dematDate: "2026-02-12T18:00:00",
    listingDate: "2026-02-16T09:00:00",
    issueDate: "6th - 10th Feb 2026",
    issueSize: "₹2,834 Cr",
    priceRange: "₹857 - ₹900",
    minInvestAmt: "₹14,400",
    minInvestQty: "16 Shares",
    fullDescription:
      "Fractal Analytics is India's first pure-play AI company to go public. The company provides artificial intelligence and analytics solutions to Fortune 500 clients across retail, consumer goods, insurance, healthcare, technology, and financial services. With a strong track record of innovation and a growing client base, Fractal is positioned to capitalize on the AI revolution in enterprise decision-making.",
    status: "Open",
    timeline: [
      { label: "Bidding starts", date: "06 Feb 2026" },
      { label: "Bidding ends", date: "10 Feb 2026" },
      { label: "Allotment", date: "11 Feb 2026" },
      { label: "Refund Init", date: "12 Feb 2026" },
      { label: "Demat Credit", date: "12 Feb 2026" },
      { label: "Listing", date: "16 Feb 2026" },
    ],
    details: {
      issueSizeRange: "₹2,834 Cr.",
      priceRange: "₹857 - ₹900",
      minAmount: "₹14,400",
      issueDates: "06-10 Feb",
      listedOn: "16 Feb 2026",
      listedPrice: "-",
      listingGains: "-",
      lotSize: "16",
    },
    userStatus: "none",
  },

  {
    id: 2,
    company: "LENSKART SOLUTIONS",
    symbol: "LENSKART",
    logo: (
      <img 
        src="https://upload.wikimedia.org/wikipedia/en/thumb/4/47/Lenskart_logo.svg/250px-Lenskart_logo.svg.png" 
        alt="Lenskart Logo" 
        className="w-full h-full object-contain mix-blend-multiply p-1"
      />
    ),
    logoBg: "bg-teal-50",
    openDate: "2026-02-12T10:00:00",
    closeDate: "2026-02-14T17:00:00",
    allotmentDate: "2026-02-15T18:00:00",
    refundDate: "2026-02-16T10:00:00",
    dematDate: "2026-02-16T18:00:00",
    listingDate: "2026-02-18T09:00:00",
    issueDate: "12th - 14th Feb 2026",
    issueSize: "₹1,600 Cr",
    priceRange: "₹820 - ₹850",
    minInvestAmt: "₹14,450",
    minInvestQty: "17 Shares",
    fullDescription:
      "Lenskart is India's largest omnichannel eyewear retailer, revolutionizing the industry with its direct-to-consumer model. The company operates over 1,500 stores across India, Southeast Asia, and the Middle East, along with a robust online platform. Known for its 'home eye check-up' service and vertically integrated supply chain, Lenskart aims to use IPO proceeds to expand its manufacturing capabilities and enter new international markets.",
    status: "Upcoming",
    timeline: [
      { label: "Bidding starts", date: "12 Feb 2026" },
      { label: "Bidding ends", date: "14 Feb 2026" },
      { label: "Allotment", date: "15 Feb 2026" },
      { label: "Refund Init", date: "16 Feb 2026" },
      { label: "Demat Credit", date: "16 Feb 2026" },
      { label: "Listing", date: "18 Feb 2026" },
    ],
    details: {
      issueSizeRange: "₹1,600 Cr.",
      priceRange: "₹820 - ₹850",
      minAmount: "₹14,450",
      issueDates: "12-14 Feb",
      listedOn: "18 Feb 2026",
      listedPrice: "-",
      listingGains: "-",
      lotSize: "17",
    },
    userStatus: "none",
  },

  // CASE 3: CLOSED - Allotted (User Got Shares)
  {
    id: 3,
    company: "ZOMATO LTD",
    symbol: "ZOMATO",
    logo: (
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/b/bd/Zomato_Logo.svg" 
        alt="Zomato Logo" 
        className="w-full h-full object-contain p-1"
      />
    ),
    logoBg: "bg-white",
    openDate: "2025-12-01T10:00:00",
    closeDate: "2025-12-03T17:00:00",
    allotmentDate: "2025-12-04T18:00:00",
    refundDate: "2025-12-05T10:00:00",
    dematDate: "2025-12-05T18:00:00",
    listingDate: "2025-12-08T09:00:00",
    issueDate: "1st - 3rd Dec 2025",
    issueSize: "₹9,375 Cr",
    priceRange: "₹72 - ₹76",
    minInvestAmt: "₹14,820",
    minInvestQty: "195 Shares",
    fullDescription:
      "Zomato is a technology platform connecting customers, restaurant partners and delivery partners, serving their multiple needs. Customers use the platform to search and discover restaurants, read and write customer generated reviews, view and upload photos, order food delivery, book a table and make payments while dining-out at restaurants. The platform also provides restaurant industry partners with marketing tools to engage and acquire customers to grow their business.",
    status: "Closed",
    timeline: [
      { label: "Bidding starts", date: "01 Dec 2025" },
      { label: "Bidding ends", date: "03 Dec 2025" },
      { label: "Allotment", date: "04 Dec 2025" },
      { label: "Refund Init", date: "05 Dec 2025" },
      { label: "Demat Credit", date: "05 Dec 2025" },
      { label: "Listing", date: "08 Dec 2025" },
    ],
    details: {
      issueSizeRange: "₹9,375 Cr.",
      priceRange: "₹72 - ₹76",
      minAmount: "₹14,820",
      issueDates: "01-03 Dec",
      listedOn: "08 Dec 2025",
      listedPrice: "₹115",
      listingGains: "+51%",
      lotSize: "195",
    },
    userStatus: "allotted",
  },

  // CASE 4: CLOSED - Refunded (User Didn't Get Shares)
  {
    id: 4,
    company: "SWIGGY",
    symbol: "SWIGGY",
    logo: (
      <img 
        src="https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/Swiggy_Logo.svg/250px-Swiggy_Logo.svg.png" 
        alt="Swiggy Logo" 
        className="w-full h-full object-contain p-1"
      />
    ),
    logoBg: "bg-white",
    openDate: "2025-11-06T10:00:00",
    closeDate: "2025-11-08T17:00:00",
    allotmentDate: "2025-11-11T18:00:00",
    refundDate: "2025-11-12T10:00:00",
    dematDate: "2025-11-12T18:00:00",
    listingDate: "2025-11-13T09:00:00",
    issueDate: "6th - 8th Nov 2025",
    issueSize: "₹10,000 Cr",
    priceRange: "₹371 - ₹390",
    minInvestAmt: "₹14,820",
    minInvestQty: "38 Shares",
    fullDescription:
      "Swiggy is an Indian online food ordering and delivery platform. Founded in 2014, Swiggy provides services across multiple categories including food delivery, quick commerce (Instamart), and dining-out experiences. The company operates in over 500 cities and has built a strong last-mile delivery network with hundreds of thousands of delivery partners.",
    status: "Closed",
    timeline: [
      { label: "Bidding starts", date: "06 Nov 2025" },
      { label: "Bidding ends", date: "08 Nov 2025" },
      { label: "Allotment", date: "11 Nov 2025" },
      { label: "Refund Init", date: "12 Nov 2025" },
      { label: "Demat Credit", date: "12 Nov 2025" },
      { label: "Listing", date: "13 Nov 2025" },
    ],
    details: {
      issueSizeRange: "₹10,000 Cr.",
      priceRange: "₹371 - ₹390",
      minAmount: "₹14,820",
      issueDates: "06-08 Nov",
      listedOn: "13 Nov 2025",
      listedPrice: "₹420",
      listingGains: "+7.7%",
      lotSize: "38",
    },
    userStatus: "refunded",
  },

  // CASE 5: TBA - Notify Me (No Dates Announced)
  {
    id: 5,
    company: "HEXAWARE TECH",
    symbol: "HEXAWARE",
    logo: (
      <img 
        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA+UlEQVR4AWLAB0aBje4tQLVlBAMxEERRt3U6pzrVqU51qtO61Gmd6lSnOtVpnXoDpctN3m/mNtlr8lJ6fzdpf2ZW47qpxvzQT5ChHf4RkB5cYIMMV3wZl8PIR3MGyaMiBzIGkrMn+1Y0A77/TUWZM05F3h15B1XMYPlw5PLgAqeTsSry5ZBRjmZAfSbx8KHnCuIFFkckNiPFKgiyQAnVGOqjUFtWUOGAChapPgFyuwoyRajgFKlPMbLD0L6CvIhgBsttx3D96ym4ocwZpfspmDwZVml5knY/BeeWFTQSydMPGjBHGpC+/MGVdng9Qw9YjHy/k6BxRs/PGzTH9GkCJCzzAAAAAElFTkSuQmCC" 
        alt="Hexaware Logo" 
        className="w-full h-full object-contain mix-blend-multiply p-2"
      />
    ),
    logoBg: "bg-blue-50",
    openDate: null,
    closeDate: null,
    allotmentDate: null,
    refundDate: null,
    dematDate: null,
    listingDate: null,
    issueDate: "To be announced",
    issueSize: "₹9,950 Cr",
    priceRange: "TBA",
    minInvestAmt: "TBA",
    minInvestQty: "TBA",
    fullDescription:
      "Hexaware Technologies is an IT services company that provides digital transformation, cloud, data analytics, and application modernization services to clients globally. The company is returning to the public markets after being taken private. With strong capabilities in automation and AI-driven solutions, Hexaware serves clients across banking, healthcare, insurance, and manufacturing sectors.",
    status: "Pre-Filing",
    timeline: [],
    details: {
      issueSizeRange: "₹9,950 Cr",
      priceRange: "TBA",
      minAmount: "TBA",
      issueDates: "TBA",
      listedOn: "TBA",
      listedPrice: "-",
      listingGains: "-",
      lotSize: "TBA",
    },
    userStatus: "none",
  },

  // CASE 6: OPEN - User Already Applied (Can't Apply Again)
  {
    id: 6,
    company: "IMAGINE MARKETING (boAt)",
    symbol: "BOAT",
    logo: (
      <img 
        src="https://www.boat-lifestyle.com/cdn/shop/files/boAt_logo_black_24889e30-925c-4185-a028-9fef497a8e44.svg?v=1732879339" 
        alt="boAt Logo" 
        className="w-full h-full object-contain mix-blend-multiply p-2"
      />
    ),
    logoBg: "bg-red-50",
    openDate: "2026-02-05T10:00:00",
    closeDate: "2026-02-11T17:00:00",
    allotmentDate: "2026-02-12T18:00:00",
    refundDate: "2026-02-13T10:00:00",
    dematDate: "2026-02-13T18:00:00",
    listingDate: "2026-02-14T09:00:00",
    issueDate: "5th - 11th Feb 2026",
    issueSize: "₹2,000 Cr",
    priceRange: "₹450 - ₹475",
    minInvestAmt: "₹14,250",
    minInvestQty: "30 Shares",
    fullDescription:
      "Imagine Marketing Limited, the parent company of boAt, is India's leading digital-first consumer products brand. boAt offers a wide range of high-quality, aspirational lifestyle audio products and smartwatches. The brand has established a clear leadership position in the Indian market through its effective marketing strategy and ability to identify emerging trends in the hearables and wearables categories.",
    status: "Open",
    timeline: [
      { label: "Bidding starts", date: "05 Feb 2026" },
      { label: "Bidding ends", date: "11 Feb 2026" },
      { label: "Allotment", date: "12 Feb 2026" },
      { label: "Refund Init", date: "13 Feb 2026" },
      { label: "Demat Credit", date: "13 Feb 2026" },
      { label: "Listing", date: "14 Feb 2026" },
    ],
    details: {
      issueSizeRange: "₹2,000 Cr.",
      priceRange: "₹450 - ₹475",
      minAmount: "₹14,250",
      issueDates: "05-11 Feb",
      listedOn: "14 Feb 2026",
      listedPrice: "-",
      listingGains: "-",
      lotSize: "30",
    },
    userStatus: "applied",
  },
];

export const getIPOById = (id: number): IPOData | undefined => {
  return IPO_DATA.find((ipo) => ipo.id === id);
};