// Spider Web Animation Background
class SpiderBackground {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error('Container not found:', containerId);
            return;
        }
        
        this.circles = [];
        this.mousePosition = { x: -1000, y: -1000 };
        this.animationFrameId = null;
        
        this.init();
    }
    
    init() {
        this.setupContainer();
        this.generateCircles();
        this.setupEventListeners();
        this.animate();
    }
    
    setupContainer() {
        this.container.style.position = 'relative';
        this.container.style.minHeight = '100vh';
        this.container.style.width = '100%';
        this.container.style.overflow = 'hidden';
        
        // Create background gradient
        const gradient = document.createElement('div');
        gradient.className = 'spider-gradient';
        this.container.appendChild(gradient);
        
        // Create SVG for lines
        this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        this.svg.setAttribute('class', 'spider-svg');
        this.container.appendChild(this.svg);
        
        // Create container for circles
        this.circlesContainer = document.createElement('div');
        this.circlesContainer.className = 'spider-circles';
        this.container.appendChild(this.circlesContainer);
    }
    
    generateCircles() {
        // Clear existing circles
        this.circles = [];
        this.circlesContainer.innerHTML = '';
        
        const rect = this.container.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const numCircles = Math.floor((width * height) / 8000);
        
        for (let i = 0; i < numCircles; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const size = Math.random() * 4 + 2;
            const hue = Math.random() * 360;
            
            const circleData = {
                id: i,
                x: x,
                y: y,
                size: size,
                hue: hue,
                originalX: x,
                originalY: y
            };
            
            this.circles.push(circleData);
            
            // Create circle element
            const circleEl = document.createElement('div');
            circleEl.className = 'spider-circle';
            circleEl.dataset.id = i;
            this.circlesContainer.appendChild(circleEl);
        }
    }
    
    setupEventListeners() {
        this.handleMouseMove = this.handleMouseMove.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
        this.handleResize = this.handleResize.bind(this);
        
        this.container.addEventListener('mousemove', this.handleMouseMove);
        this.container.addEventListener('mouseleave', this.handleMouseLeave);
        window.addEventListener('resize', this.handleResize);
    }
    
    handleMouseMove(e) {
        const rect = this.container.getBoundingClientRect();
        this.mousePosition = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }
    
    handleMouseLeave() {
        this.mousePosition = { x: -1000, y: -1000 };
    }
    
    handleResize() {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.generateCircles();
        }, 100);
    }
    
    updateCircle(circle, index) {
        const distanceX = this.mousePosition.x - circle.x;
        const distanceY = this.mousePosition.y - circle.y;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        const maxDistance = 200;
        
        let x = circle.originalX;
        let y = circle.originalY;
        let opacity = 0.6;
        let brightness = 50;
        
        if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            x = circle.originalX + (distanceX * force * 0.3);
            y = circle.originalY + (distanceY * force * 0.3);
            opacity = 0.6 + (force * 0.4);
            brightness = 50 + (force * 30);
        }
        
        // Update circle position
        circle.x = x;
        circle.y = y;
        
        // Update circle element
        const circleEl = this.circlesContainer.querySelector(`[data-id="${index}"]`);
        if (circleEl) {
            circleEl.style.left = x + 'px';
            circleEl.style.top = y + 'px';
            circleEl.style.width = circle.size + 'px';
            circleEl.style.height = circle.size + 'px';
            circleEl.style.backgroundColor = `hsl(${circle.hue}, 100%, ${brightness}%)`;
            circleEl.style.opacity = opacity;
        }
    }
    
    drawLines() {
        // Clear previous lines
        while (this.svg.firstChild) {
            this.svg.removeChild(this.svg.firstChild);
        }
        
        // Draw lines from circles to mouse
        this.circles.forEach(circle => {
            const distanceToMouse = Math.sqrt(
                Math.pow(this.mousePosition.x - circle.x, 2) + 
                Math.pow(this.mousePosition.y - circle.y, 2)
            );
            
            if (distanceToMouse < 150) {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', circle.x);
                line.setAttribute('y1', circle.y);
                line.setAttribute('x2', this.mousePosition.x);
                line.setAttribute('y2', this.mousePosition.y);
                line.setAttribute('stroke', `hsl(${circle.hue}, 100%, 60%)`);
                line.setAttribute('stroke-width', '1');
                line.setAttribute('opacity', Math.max(0, 0.4 - (distanceToMouse / 150) * 0.4));
                this.svg.appendChild(line);
            }
        });
        
        // Draw lines between nearby circles
        for (let i = 0; i < this.circles.length; i++) {
            for (let j = i + 1; j < this.circles.length; j++) {
                const circle1 = this.circles[i];
                const circle2 = this.circles[j];
                
                const distance = Math.sqrt(
                    Math.pow(circle1.x - circle2.x, 2) + 
                    Math.pow(circle1.y - circle2.y, 2)
                );
                
                if (distance < 80) {
                    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                    line.setAttribute('x1', circle1.x);
                    line.setAttribute('y1', circle1.y);
                    line.setAttribute('x2', circle2.x);
                    line.setAttribute('y2', circle2.y);
                    line.setAttribute('stroke', 'rgba(255, 255, 255, 0.1)');
                    line.setAttribute('stroke-width', '0.5');
                    this.svg.appendChild(line);
                }
            }
        }
    }
    
    animate() {
        // Update all circles
        this.circles.forEach((circle, index) => {
            this.updateCircle(circle, index);
        });
        
        // Draw connecting lines
        this.drawLines();
        
        // Continue animation
        this.animationFrameId = requestAnimationFrame(() => this.animate());
    }
    
    destroy() {
        // Clean up
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        this.container.removeEventListener('mousemove', this.handleMouseMove);
        this.container.removeEventListener('mouseleave', this.handleMouseLeave);
        window.removeEventListener('resize', this.handleResize);
        
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
    }
}

// Initialize spider background when DOM is ready
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SpiderBackground;
}
