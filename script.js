// Initialize Three.js scene for the hero section
function initHeroCar() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('car-model').appendChild(renderer.domElement);
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0x00c6ff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    // Create a simple car shape
    const carGeometry = new THREE.BoxGeometry(3, 1, 1.5);
    const carMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x0072ff,
        shininess: 100,
        transparent: true,
        opacity: 0.9
    });
    const car = new THREE.Mesh(carGeometry, carMaterial);
    scene.add(car);
    
    // Add wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
    wheelGeometry.rotateZ(Math.PI / 2);
    const wheelMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
    
    const wheelPositions = [
        [1.2, -0.5, 0.8],
        [-1.2, -0.5, 0.8],
        [1.2, -0.5, -0.8],
        [-1.2, -0.5, -0.8]
    ];
    
    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.position.set(pos[0], pos[1], pos[2]);
        car.add(wheel);
    });
    
    camera.position.z = 5;
    
    // Add rotation animation
    function animate() {
        requestAnimationFrame(animate);
        
        car.rotation.y += 0.01;
        car.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Initialize interactive 3D car viewer in showcase section
function initShowcaseCar() {
    const container = document.getElementById('car-container');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xff00cc, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    // Create a more detailed car
    const carGroup = new THREE.Group();
    
    // Car body
    const bodyGeometry = new THREE.BoxGeometry(3, 0.8, 1.5);
    const bodyMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x3333ff,
        shininess: 100
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    carGroup.add(body);
    
    // Car top
    const topGeometry = new THREE.BoxGeometry(1.8, 0.6, 1.3);
    const topMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x00c6ff,
        transparent: true,
        opacity: 0.7
    });
    const top = new THREE.Mesh(topGeometry, topMaterial);
    top.position.y = 0.7;
    carGroup.add(top);
    
    // Add wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
    wheelGeometry.rotateZ(Math.PI / 2);
    const wheelMaterial = new THREE.MeshPhongMaterial({ color: 0x222222 });
    
    const wheelPositions = [
        [1.2, -0.4, 0.8],
        [-1.2, -0.4, 0.8],
        [1.2, -0.4, -0.8],
        [-1.2, -0.4, -0.8]
    ];
    
    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.position.set(pos[0], pos[1], pos[2]);
        carGroup.add(wheel);
    });
    
    scene.add(carGroup);
    
    // Add orbit controls for interactivity
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.5;
    
    camera.position.set(0, 1, 5);
    
    // Add neon underglow effect
    const underglow = new THREE.PointLight(0xff00cc, 2, 10);
    underglow.position.set(0, -1, 0);
    scene.add(underglow);
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// Initialize animated counters for stats section
function initStats() {
    const statElements = document.querySelectorAll('.stat-value');
    
    statElements.forEach(element => {
        const target = parseFloat(element.getAttribute('data-target'));
        let count = 0;
        const duration = 3000; // 3 seconds
        const increment = target / (duration / 16); // 16ms per frame
        
        const updateCount = () => {
            count += increment;
            if (count < target) {
                // Show decimals only when the target has decimals
                element.innerText = Number.isInteger(target) ? Math.ceil(count) : count.toFixed(1);
                requestAnimationFrame(updateCount);
            } else {
                element.innerText = Number.isInteger(target) ? Math.round(target) : target.toFixed(1);
            }
        };
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(element);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(element);
    });
    
    // Animate speedometer needle
    const needle = document.querySelector('.needle');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    needle.style.transform = 'translateX(-50%) rotate(180deg)';
                }, 500);
                observer.unobserve(needle);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('#stats'));
}

// Handle hotspot clicks
function initHotspots() {
    const hotspots = document.querySelectorAll('.hotspot');
    const modal = document.getElementById('feature-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalDescription = document.getElementById('modal-description');
    const closeModal = document.querySelector('.close');
    
    // Feature data
    const features = {
        engine: {
            title: "Powerful Engine",
            image: "https://images.unsplash.com/photo-1509233632312-3a1c5b5c9e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            description: "Our V12 engine delivers 750 horsepower with a top speed of 350 km/h. Experience the raw power of precision engineering."
        },
        wheels: {
            title: "Alloy Wheels",
            image: "https://images.unsplash.com/photo-1542362567-b07e54358753?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            description: "20-inch forged alloy wheels with a lightweight design for enhanced performance and aesthetics. Features a dual-color finish with machined accents."
        },
        interior: {
            title: "Luxury Interior",
            image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1025&q=80",
            description: "Premium leather upholstery with carbon fiber accents. Features heated and ventilated seats, premium sound system, and advanced climate control."
        },
        headlights: {
            title: "LED Headlights",
            image: "https://images.unsplash.com/photo-1617791112414-6e0d1c9c4c6a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            description: "Advanced LED matrix headlights with adaptive lighting technology. Provides superior visibility while reducing glare for oncoming traffic."
        }
    };
    
    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            const feature = hotspot.getAttribute('data-feature');
            const featureData = features[feature];
            
            if (featureData) {
                modalTitle.textContent = featureData.title;
                modalImage.src = featureData.image;
                modalImage.alt = featureData.title;
                
                // Preload image to ensure it displays properly
                const img = new Image();
                img.onload = function() {
                    modalImage.src = featureData.image;
                    modal.style.display = 'block';
                };
                img.src = featureData.image;
            }
        });
        
        // Add hover effect
        hotspot.addEventListener('mouseenter', () => {
            hotspot.style.transform = 'scale(1.2)';
            hotspot.style.zIndex = '20';
        });
        
        hotspot.addEventListener('mouseleave', () => {
            hotspot.style.transform = 'scale(1)';
            hotspot.style.zIndex = '10';
        });
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Initialize star ratings animation
function initStarRatings() {
    const stars = document.querySelectorAll('.stars i');
    
    stars.forEach((star, index) => {
        // Set a delay for each star to create a sequential animation
        setTimeout(() => {
            star.setAttribute('data-feather', 'star');
            feather.replace();
        }, index * 200);
    });
}

// Initialize all components when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Feather icons
    feather.replace();
    
    // Initialize 3D scenes
    initHeroCar();
    initShowcaseCar();
    
    // Initialize stats counters
    initStats();
    
    // Initialize hotspots
    initHotspots();
    
    // Initialize star ratings
    initStarRatings();
    
    // Add smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.classList.add('neon-glow');
        });
        
        button.addEventListener('mouseleave', () => {
            button.classList.remove('neon-glow');
        });
    });
});