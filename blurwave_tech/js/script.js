// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Simple form validation
//const contactForm = document.getElementById('contactForm');
///if (contactForm) {
///    contactForm.addEventListener('submit', function(e) {
  ///      e.preventDefault();
   ///     alert('Thanks for your message! We\'ll get back to you soon.');
   ///     this.reset();
   /// });
///}

// Contact form error handling with WhatsApp redirect
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show error message and redirect to WhatsApp
        showErrorMessage();
    });
    
    function showErrorMessage() {
        // Create error message overlay
        const errorOverlay = document.createElement('div');
        errorOverlay.style.position = 'fixed';
        errorOverlay.style.top = '0';
        errorOverlay.style.left = '0';
        errorOverlay.style.width = '100%';
        errorOverlay.style.height = '100%';
        errorOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
        errorOverlay.style.display = 'flex';
        errorOverlay.style.flexDirection = 'column';
        errorOverlay.style.alignItems = 'center';
        errorOverlay.style.justifyContent = 'center';
        errorOverlay.style.zIndex = '2000';
        errorOverlay.style.color = 'white';
        errorOverlay.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
        
        errorOverlay.innerHTML = `
            <div style="background: white; color: #333; padding: 30px; border-radius: 15px; text-align: center; max-width: 500px; width: 90%; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">
                <div style="font-size: 60px; color: #ff6b6b; margin-bottom: 20px;">
                    <i class="fas fa-exclamation-circle"></i>
                </div>
                <h2 style="margin-bottom: 15px; color: #0a192f;">Message Not Sent</h2>
                <p style="margin-bottom: 25px; line-height: 1.6;">We're currently unable to receive messages through this form. Please contact us directly via WhatsApp for immediate assistance.</p>
                <div style="display: flex; gap: 15px; justify-content: center;">
                    <button id="whatsappRedirect" style="background: #25D366; color: white; border: none; padding: 12px 25px; border-radius: 50px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.3s ease;">
                        <i class="fab fa-whatsapp"></i> Chat on WhatsApp
                    </button>
                    <button id="closeError" style="background: #f8f9fa; color: #333; border: 1px solid #ddd; padding: 12px 25px; border-radius: 50px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                        Close
                    </button>
                </div>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(errorOverlay);
        
        // Prevent scrolling when modal is open
        document.body.style.overflow = 'hidden';
        
        // Add event listeners
        document.getElementById('whatsappRedirect').addEventListener('click', redirectToWhatsAppFromForm);
        document.getElementById('closeError').addEventListener('click', function() {
            document.body.removeChild(errorOverlay);
            document.body.style.overflow = 'auto';
        });
        
        // Close on overlay click
        errorOverlay.addEventListener('click', function(e) {
            if (e.target === errorOverlay) {
                document.body.removeChild(errorOverlay);
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    function redirectToWhatsAppFromForm() {
        // Get form values for pre-filled message
        const name = document.getElementById('name')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const service = document.getElementById('service')?.value || 'General Inquiry';
        const message = document.getElementById('message')?.value || '';
        
        // Replace with your actual WhatsApp number
        const phoneNumber = '2348072738674'; // Format: country code + number without spaces
        
        // Create detailed message
        const whatsappMessage = `Hello Blurwave Tech! I tried to contact you through your website but encountered an issue.

Name: ${name}
Email: ${email}
Service: ${service}
Message: ${message}

Please assist me with my inquiry.`;
        
        // Encode the message for URL
        const encodedMessage = encodeURIComponent(whatsappMessage);
        
        // Create the WhatsApp URL
        const whatsappURL = 'https://api.whatsapp.com/send?phone=2348072738674&text=Hello%20Blurwave%20Tech,%20I%20tried%20to%20contact%20you%20through%20your%20website%20but%20encountered%20an%20issue,%20my%20name%20is%20...';
        
        // Open WhatsApp in a new tab
        window.open(whatsappURL, '_blank');
        
        // Close the error modal
        const errorOverlay = document.querySelector('div[style*="position: fixed; top: 0;"]');
        if (errorOverlay) {
            document.body.removeChild(errorOverlay);
            document.body.style.overflow = 'auto';
        }
        
        // Optional: Reset the form
        contactForm.reset();
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        } else {
            window.location.href = this.href;
        }
    });
});

// Sticky header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// WhatsApp floating button functionality
function initWhatsAppButton() {
    // Create WhatsApp button element
    const whatsappButton = document.createElement('div');
    whatsappButton.className = 'whatsapp-float';
    whatsappButton.innerHTML = `
        <i class="fab fa-whatsapp"></i>
        <span class="whatsapp-tooltip">Chat with us on WhatsApp!</span>
    `;
    
    // Add click event
    whatsappButton.addEventListener('click', function() {
        // Replace with your actual WhatsApp number
        const phoneNumber = '2348072738674'; // Format: country code + number without spaces
        
        // Pre-defined message
        const message = 'Hello Blurwave Tech! I would like to get more information about your services.';
        
        // Encode the message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Create the WhatsApp URL
        const whatsappURL = 'https://api.whatsapp.com/send?phone=2348072738674&text=Hello%20Blurwave%20Tech,%20Im%20interested%20in%20a%20service%20you%20guys%20offer,%20my%20name%20is%20;'
        
        // Open WhatsApp in a new tab
        window.open(whatsappURL, '_blank');
    });
    
    // Add to page
    document.body.appendChild(whatsappButton);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initWhatsAppButton();
});