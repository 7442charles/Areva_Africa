const carouselData = [
  {
    title: "Warehouse Management",
    message: "Our Integrated Warehouse, Distribution & CRM System is a comprehensive business management platform designed to help organizations manage inventory, control distribution, and strengthen customer relationships.",
    bgImage: "Assets/images/hero_bg.png"
  },
  {
    title: "Supply Chain Solutions",
    message: "Streamline your logistics and optimize your delivery routes with our advanced tracking and automation tools built for the modern African market.",
    bgImage: "Assets/images/supply_chain_bg.png" 
  },
  {
    title: "Real-Time Analytics",
    message: "Make data-driven decisions with powerful reporting tools that give you a bird's-eye view of your entire inventory and sales performance in real-time.",
    bgImage: "Assets/images/analytics_bg.png" 
  }
];

let currentIndex = 0;
const heroSection = document.getElementById('hero-carousel');
const heroContent = document.getElementById('hero-content');
const heroTitle = document.getElementById('hero-title');
const heroMessage = document.getElementById('hero-message');
const indicatorsContainer = document.getElementById('hero-indicators');

// Initialize Indicators
function createIndicators() {
  carouselData.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = `h-3 w-3 rounded-full transition-all duration-300 ${i === 0 ? 'bg-white scale-110' : 'bg-white opacity-40'}`;
    indicatorsContainer.appendChild(dot);
  });
}

function updateCarousel(index) {
  // 1. Start Fade Out
  heroContent.classList.replace('opacity-100', 'opacity-0');

  setTimeout(() => {
    const item = carouselData[index];

    // 2. Change Content
    heroTitle.innerText = item.title;
    heroMessage.innerText = item.message;
    heroSection.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0.6), #8CFF00CC), url('${item.bgImage}')`;

    // 3. Update Indicators
    const dots = indicatorsContainer.querySelectorAll('span');
    dots.forEach((dot, i) => {
      dot.className = `h-3 w-3 rounded-full transition-all duration-300 ${i === index ? 'bg-white scale-125' : 'bg-white opacity-40'}`;
    });

    // 4. Fade In
    heroContent.classList.replace('opacity-0', 'opacity-100');
  }, 500); // Wait for fade-out to finish
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % carouselData.length;
  updateCarousel(currentIndex);
}

// Start
createIndicators();
setInterval(nextSlide, 5000); // 5 Seconds