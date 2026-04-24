document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // Particles JS Configuration
    if (window.particlesJS) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 40,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#00f0ff", "#7000ff"]
                },
                "shape": {
                    "type": "circle"
                },
                "opacity": {
                    "value": 0.5,
                    "random": true
                },
                "size": {
                    "value": 3,
                    "random": true
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#ffffff",
                    "opacity": 0.1,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 1,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.5
                        }
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

    // Typing effect for the hero section
    const typeText = "Arduino & IoT";
    const typeElement = document.querySelector('.type-effect');
    let i = 0;
    
    if (typeElement) {
        typeElement.textContent = '';
        const typeWriter = () => {
            if (i < typeText.length) {
                typeElement.textContent += typeText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        setTimeout(typeWriter, 500);
    }

    // Google Sheets Form Submission
    const form = document.getElementById('google-sheet-form');
    const statusText = document.getElementById('form-status');
    // Replace this URL with the Google Apps Script Web App URL
    const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            
            if (scriptURL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
                statusText.style.display = 'block';
                statusText.style.color = '#ffaa00';
                statusText.innerText = 'Please replace the scriptURL in script.js with your Google Apps Script URL.';
                return;
            }

            const btn = document.getElementById('submit-btn');
            btn.disabled = true;
            btn.innerText = 'Sending...';
            
            fetch(scriptURL, { method: 'POST', body: new FormData(form) })
                .then(response => {
                    statusText.style.display = 'block';
                    statusText.style.color = '#00ff00';
                    statusText.innerText = 'Message sent successfully!';
                    form.reset();
                    btn.disabled = false;
                    btn.innerText = 'Send Message';
                    setTimeout(() => { statusText.style.display = 'none'; }, 5000);
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    statusText.style.display = 'block';
                    statusText.style.color = '#ff0055';
                    statusText.innerText = 'Failed to send message. Please try again.';
                    btn.disabled = false;
                    btn.innerText = 'Send Message';
                });
        });
    }
});
