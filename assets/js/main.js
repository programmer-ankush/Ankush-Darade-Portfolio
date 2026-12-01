(function() {
  "use strict";



  // 1. Define the birth date
    const birthDate = new Date("2000-05-08"); 
    
    // 2. Get the current date from the global system
    const today = new Date();
    
    // 3. Calculate the difference in years
    let age = today.getFullYear() - birthDate.getFullYear();
    
    // 4. Check if the birthday has actually happened yet this year
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();

    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age--;
    }

    // 5. Inject the final number into your HTML
    document.getElementById("display-age").textContent = age;





  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos,
      behavior: 'smooth'
    })
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('body').classList.toggle('mobile-nav-active')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Scroll with offset on links with class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let body = select('body')
      if (body.classList.contains('mobile-nav-active')) {
        body.classList.remove('mobile-nav-active')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with offset on page load with hash links in the URL
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Preloader
   */
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove()
    });
  }

  /**
   * Hero type effect
   */
  const typed = select('.typed')
  if (typed) {
    let typed_strings = typed.getAttribute('data-typed-items')
    typed_strings = typed_strings.split(',')
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 1000
    });
  }

  /**
   * Skills animation
   */
  let skillsContent = select('.skills-content');
  if (skillsContent) {
    new Waypoint({
      element: skillsContent,
      offset: '80%',
      handler: function(direction) {
        let progress = select('.progress .progress-bar', true);
        progress.forEach((el) => {
          el.style.width = el.getAttribute('aria-valuenow') + '%'
        });
      }
    })
  }

  /**
   * Portfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          AOS.refresh()
        });
      }, true);
    }
  });

  /**
   * Initiate portfolio lightbox
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Initiate portfolio details lightbox
   */
  const portfolioDetailsLightbox = GLightbox({
    selector: '.portfolio-details-lightbox',
    width: '90%',
    height: '90vh'
  });

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });


  // 1. Initial load
  new PureCounter();


  // Global State
let currentMedia = [];
let slideIdx = 0;

  /**
   * Fetch and display movie content
   */
  document.addEventListener("DOMContentLoaded", () => {
    loadContent2();

  });


function loadContent2() {
    fetch('assets/Portfolio/Project_list.json')
        .then(response => response.json())
        .then(data => {
            const contentSection2 = document.querySelector('.portfolio-containerss2');
            if(!contentSection2) return;
            
            contentSection2.innerHTML = '';
            data.forEach(item => {
                const movieCard2 = document.createElement('div');
                movieCard2.classList.add('movie-card');
                
                // Use a click listener instead of inline attribute to avoid scope errors
                movieCard2.addEventListener('click', () => openModal(item));
                
                movieCard2.innerHTML = `
                    <img src="${item.image}" alt="${item.title}">
                    <br>
                    <h5>${item.title}</h5>
                    <p>${item.description}</p>
                    <div class="icon-overlay">
                        <a href="javascript:void(0)">
                            <i class="fa-solid fa-up-right-from-square"></i>
                        </a>
                    </div>
                `;
                contentSection2.appendChild(movieCard2);
            });
        })
        .catch(error => console.error('Error fetching data:', error));
}

// Attach these to window to ensure HTML attributes can find them
window.openModal = function(item) {
    const modal = document.getElementById('projectModal');
    
    document.getElementById('m-title').innerText = item.title;
    document.getElementById('m-desc').innerText = item.description;
    document.getElementById('m-details').innerText = item.details || " ";
    
    const linkObj = document.getElementById('m-link');
    linkObj.href = item.link1 || "#";
    linkObj.innerText = item.link1 || "No Link Available";

    currentMedia = item.media || [{type: 'image', url: item.image}];
    slideIdx = 0;
    
    updateDisplay();
    modal.style.display = "flex"; // Using flex for centering logic
    document.body.style.overflow = "hidden"; 
};





//youtube video
function getYouTubeEmbedUrl(rawUrl) {
    try {
        const url = new URL(rawUrl);
        let videoId = '';

        if (url.hostname === 'youtu.be') {
            videoId = url.pathname.replace(/^\/+/, '').split('/')[0];
        } else if (url.hostname.includes('youtube.com')) {
            if (url.pathname === '/watch') {
                videoId = url.searchParams.get('v') || '';
            } else if (url.pathname.startsWith('/embed/') || url.pathname.startsWith('/shorts/')) {
                videoId = url.pathname.split('/')[2] || '';
            }
        }

        if (!videoId) return rawUrl;

        const embedUrl = new URL(`https://www.youtube.com/embed/${videoId}`);
        embedUrl.searchParams.set('modestbranding', '1');
        embedUrl.searchParams.set('rel', '0');
        embedUrl.searchParams.set('controls', '1');
        embedUrl.searchParams.set('autoplay', '1');
        embedUrl.searchParams.set('mute', '1');
        embedUrl.searchParams.set('loop', '1');
        embedUrl.searchParams.set('playlist', videoId);
        return embedUrl.toString();
    } catch {
        return rawUrl;
    }
}

window.updateDisplay = function() {
    const container = document.getElementById('mediaWrapper');
    const dotBox = document.getElementById('dotContainer');
    const mediaItem = currentMedia[slideIdx];

    if (!mediaItem) return;

    if (mediaItem.type === 'video') {
        const videoUrl = mediaItem.url;

        // CASE A: YouTube Video
        if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
            const secureUrl = getYouTubeEmbedUrl(videoUrl);

            container.innerHTML = `
                <iframe src="${secureUrl}" 
                    frameborder="0" 
                    allowfullscreen 
                    style="width:100%; height:100%;" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
                </iframe>`;
        } 

        else {
          container.innerHTML = `
              <video width="100%" height="100%" 
                  controls 
                  autoplay 
                  muted 
                  loop
                  playsinline
                  preload="metadata"
                  controlsList="nodownload" 
                  oncontextmenu="return false;"
                  style="object-fit: contain; background: #000;">
                  <source src="${videoUrl}" type="video/mp4">
                  Your browser does not support the video tag.
              </video>`;
        }

    } else {
        // Handle Images
        const url = mediaItem.url || mediaItem;
        container.innerHTML = `<img src="${url}" style="width:100%; height:100%; object-fit:contain;" oncontextmenu="return false;">`;
    }

    // Update Dots
    dotBox.innerHTML = currentMedia.map((_, i) => 
        `<span class="dot ${i === slideIdx ? 'active' : ''}" onclick="goToSlide(${i})"></span>`
    ).join('');
};



window.moveSlide = function(n) {
    if(currentMedia.length <= 1) return;
    slideIdx = (slideIdx + n + currentMedia.length) % currentMedia.length;
    updateDisplay();
};

window.goToSlide = function(n) {
    slideIdx = n;
    updateDisplay();
};

// Keyboard Listener for Arrow Keys and Escape
document.addEventListener('keydown', (event) => {
    const modal = document.getElementById('projectModal');
    
    // Only run if the modal is open
    if (modal.style.display === "flex" || modal.style.display === "block") {
        
        // 1. Arrow Key Navigation
        if (event.key === "ArrowLeft") {
            moveSlide(-1);
        } else if (event.key === "ArrowRight") {
            moveSlide(1);
        } 
        
        // 2. Spacebar Play/Pause Logic
        else if (event.key === " " || event.code === "Space") {
            const videoElement = document.querySelector('#mediaWrapper video');
            
            if (videoElement) {
                event.preventDefault(); // Prevent page from scrolling
                
                if (videoElement.paused) {
                    videoElement.play();
                } else {
                    videoElement.pause();
                }
            }
        }
        
        // 3. Escape to close
        else if (event.key === "Escape") {
            closeModal();
        }
    }
});

window.closeModal = function() {
    const modal = document.getElementById('projectModal');
    modal.style.display = "none";
    document.getElementById('mediaWrapper').innerHTML = ""; 
    document.body.style.overflow = "auto"; 
};

// Auto-close on Outside Click Logic
window.onclick = function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        closeModal();
    }
};

// Keyboard listener for Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});



// Counts of profile
function cb(response) {
      document.getElementById('count').innerText = response.value;
  }

  // This creates a unique counter for your specific page
async function getVisits() {
    try {
        // This increments the count for your specific Netlify URL
        const response = await fetch('https://abacus.jasoncameron.dev/hit/ankush-darade.netlify.app/visits');
        const data = await response.json();
        document.getElementById('visitor-count').innerText = data.value;
    } catch (error) {
        console.log("Error loading count", error);
        document.getElementById('visitor-count').innerText = "Unavailable";
    }
  }
  getVisits();

})();


