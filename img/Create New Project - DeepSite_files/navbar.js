class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    width: 100%;
                }
                
                nav {
                    background: var(--bg-color, white);
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                }
                
                .container {
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }
                
                .nav-link {
                    transition: all 0.3s ease;
                    color: var(--text-color, #4b5563);
                }
                
                .nav-link:hover {
                    transform: translateY(-2px);
                    color: var(--primary-500);
                }
                
                .mobile-menu-button {
                    display: none;
                }
                
                @media (max-width: 768px) {
                    .nav-items {
                        display: none;
                    }
                    
                    .mobile-menu-button {
                        display: block;
                    }
                    
                    .mobile-menu {
                        position: absolute;
                        top: 100%;
                        left: 0;
                        width: 100%;
                        background: var(--bg-color, white);
                        padding: 1rem;
                        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                    }
                    
                    .mobile-menu a {
                        display: block;
                        padding: 0.5rem 0;
                    }
                }
            </style>
            <nav>
                <div class="container">
                    <div class="flex justify-between items-center py-4">
                        <div class="flex items-center space-x-2">
                            <div class="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
                                <i data-feather="copy"></i>
                            </div>
                            <span class="text-xl font-bold">WhatsWizard</span>
                        </div>
                        
                        <div class="nav-items flex items-center space-x-6">
                            <a href="#" class="nav-link text-primary-500 font-medium">Home</a>
                            <a href="#" class="nav-link">Features</a>
                            <a href="#" class="nav-link">FAQ</a>
                            <a href="#" class="nav-link">Contact</a>
                        </div>
                        
                        <button id="themeToggle" class="p-2 rounded-full">
                            <i data-feather="moon" class="hidden dark:block"></i>
                            <i data-feather="sun" class="dark:hidden"></i>
                        </button>
                        
                        <button class="mobile-menu-button md:hidden">
                            <i data-feather="menu"></i>
                        </button>
                    </div>
                </div>
            </nav>
        `;
        
        // Theme toggle
        const themeToggle = this.shadowRoot.getElementById('themeToggle');
        themeToggle.addEventListener('click', toggleTheme);
        
        // Mobile menu toggle
        const mobileMenuButton = this.shadowRoot.querySelector('.mobile-menu-button');
        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', toggleMobileMenu);
        }
        
        function toggleTheme() {
            const html = document.documentElement;
            if (html.classList.contains('dark')) {
                html.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                html.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
            feather.replace();
        }
        
        function toggleMobileMenu() {
            // Implement mobile menu toggle logic
        }
    }
}

customElements.define('custom-navbar', CustomNavbar);