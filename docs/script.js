document.addEventListener("DOMContentLoaded", () => {
    // --- SAFEGUARDS ---
    const hasGsap = typeof gsap !== "undefined";
    const hasLenis = typeof Lenis !== "undefined";

    // Ocultar loader después de 5s pase lo que pase (failsafe)
    setTimeout(() => {
        const loader = document.querySelector(".loader-overlay");
        if (loader && getComputedStyle(loader).opacity !== "0") {
            loader.style.transition = "opacity 1s ease";
            loader.style.opacity = "0";
            setTimeout(() => loader.style.display = "none", 1000);
            console.warn("Loader ocultado por timeout de seguridad.");
        }
    }, 5000);

    if (!hasGsap || !hasLenis) {
        console.error("GSAP o Lenis no cargaron. Se muestra versión sin animaciones.");
        document.body.classList.remove("loading");

        // Ocultar loader manualmente
        const loader = document.querySelector(".loader-overlay");
        if(loader) loader.style.display = "none";
        return;
    }

    // --- INICIALIZACIÓN ---
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
        duration: 1.5, // Increased duration specifically for softer scroll
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        direction: 'vertical',
        gestureDirection: 'vertical',
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // --- SCROLL SUAVE EN ANCHORS (Navegación) ---
    const anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            console.log("Navegando a:", targetId);

            // Detener cualquier scroll actual para suavidad instantánea
            lenis.stop();
            lenis.start();

            // Configuración cinemática personalizada
            // Easing: expoOut
            const easeOutExpo = (x) => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);

            const scrollOptions = {
                offset: 0,
                immediate: false,
                duration: 2.0, // 2 segundos de viaje
                easing: easeOutExpo
            };

            // Caso 1: Ir al inicio (Logo o href="#")
            if (!targetId || targetId === "#") {
                lenis.scrollTo(0, scrollOptions);
                return;
            }

            // Caso 2: Ir a una sección específica
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                lenis.scrollTo(targetElement, scrollOptions);
            } else {
                console.warn("Elemento destino no encontrado:", targetId);
            }
        });
    });

    // --- DETECCIÓN DE SECCIÓN ACTIVA EN NAV ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Usamos ScrollTrigger para detectar la sección visible
    sections.forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: "top center", // Se activa cuando el top de la sección llega al centro del viewport
            end: "bottom center", // Se desactiva cuando el fondo de la sección pasa el centro
            onToggle: (self) => {
                if (self.isActive) {
                    // Remover clase activa de todos
                    navLinks.forEach(link => link.classList.remove('active-link'));

                    // Añadir clase activa al link correspondiente
                    const id = section.getAttribute('id');
                    const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active-link');
                    }
                }
            }
        });
    });

    // --- ANIMACIONES ---

    // 1. Loader "Despertar"
    const tlLoader = gsap.timeline();

    tlLoader
        .from(".loader-text span", {
            y: 100,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out"
        })
        .to(".loader-overlay", {
            y: "-100%",
            duration: 1,
            ease: "expo.inOut",
            delay: 0.5
        })
        .from(".hero-content > *", {
            y: 100,
            opacity: 0,
            stagger: 0.1,
            duration: 1,
            ease: "power4.out"
        }, "-=0.5");


    // 2. Parallax del Logo en Hero
    gsap.to(".jaguar-logo-container", {
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 200,
        opacity: 0.5,
        scale: 0.8
    });

    // 3. El Túnel Dorado (Efecto de expansión)
    gsap.fromTo(".golden-tunnel-bg",
        { scale: 0.5, opacity: 0 },
        {
            scale: 1.5,
            opacity: 0.6,
            scrollTrigger: {
                trigger: "#manifiesto",
                start: "top center",
                end: "bottom top",
                scrub: 1
            }
        }
    );

    // 4. Reveal de Textos (Split ambicioso)
    const splitTypes = document.querySelectorAll('.reveal-type');

    splitTypes.forEach((char, i) => {
        gsap.from(char, {
            scrollTrigger: {
                trigger: char,
                start: "top 80%",
                end: "top 20%",
                scrub: true,
                markers: false
            },
            opacity: 0.1,
            stagger: 0.1
        });
    });

    // 5. Cards "Pilares" (Horizontal Scroll o Stagger vertical)
    gsap.from(".pilar-card", {
        scrollTrigger: {
            trigger: "#pilares",
            start: "top 70%"
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        clearProps: "all"
    });

    // 6. La Jaula (Líneas que desaparecen)
    gsap.to(".cage-lines .line", {
        scrollTrigger: {
            trigger: "#libertad",
            start: "top center",
            end: "bottom center",
            scrub: 1
        },
        scaleY: 0,
        opacity: 0,
        stagger: 0.1
    });

    // 7. Marquee Laboratorios (Movimiento horizontal)
    gsap.to(".marquee-inner", {
        scrollTrigger: {
            trigger: ".transition-marquee",
            start: "top bottom", // Empieza cuando el top del elemento entra por abajo del viewport
            end: "bottom top", // Termina cuando el bottom del elemento sale por arriba
            scrub: 1
        },
        x: "-20%", // Desplaza el texto horizontalmente
        ease: "none"
    });

    // --- ANIMACIÓN TÚNEL THREE.JS ---
    function initTunnelShader() {
        const container = document.getElementById('tunnel-container');
        if (!container || typeof THREE === "undefined") return;

        // Vertex shader
        const vertexShader = `
          void main() {
            gl_Position = vec4( position, 1.0 );
          }
        `;

        // Fragment shader
        const fragmentShader = `
          #define TWO_PI 6.2831853072
          #define PI 3.14159265359

          precision highp float;
          uniform vec2 resolution;
          uniform float time;

          void main(void) {
            vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
            float t = time*0.05;
            float lineWidth = 0.002;

            vec3 color = vec3(0.0);
            for(int j = 0; j < 3; j++){
              for(int i=0; i < 5; i++){
                color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));
              }
            }
            
            gl_FragColor = vec4(color[0],color[1],color[2],1.0);
          }
        `;

        const camera = new THREE.Camera();
        camera.position.z = 1;

        const scene = new THREE.Scene();
        const geometry = new THREE.PlaneGeometry(2, 2);

        const uniforms = {
          time: { type: "f", value: 1.0 },
          resolution: { type: "v2", value: new THREE.Vector2() },
        };

        const material = new THREE.ShaderMaterial({
          uniforms: uniforms,
          vertexShader: vertexShader,
          fragmentShader: fragmentShader,
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        const onWindowResize = () => {
          const width = container.clientWidth;
          const height = container.clientHeight;
          renderer.setSize(width, height);
          uniforms.resolution.value.x = renderer.domElement.width;
          uniforms.resolution.value.y = renderer.domElement.height;
        };

        onWindowResize();
        window.addEventListener("resize", onWindowResize, false);

        const animate = () => {
          requestAnimationFrame(animate);
          uniforms.time.value += 0.05;
          renderer.render(scene, camera);
        };

        animate();
    }

    // Iniciar animación del túnel
    initTunnelShader();

});
