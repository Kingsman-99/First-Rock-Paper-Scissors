class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    width: 100%;
                    margin-top: auto;
                }
                
                footer {
                    background: var(--bg-color, white);
                    border-top: 1px solid var(--border-color, #e5e7eb);
                }
                
                .container {
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }
                
                .footer-link {
                    transition: all 0.2s ease;
                    color: var(--text-color, #6b7280);
                }
                
                .footer-link:hover {
                    color: var(--primary-500);
                    transform: translateX(2px);
                }
                
                @media (max-width: 768px) {
                    .footer-content {
                        flex-direction: column;
                        text-align: center;
                    }
                    
                    .footer-links {
                        margin-top: 1rem;
                    }
                }
            </style>
            <footer>
                <div class="container">
                    <div class="footer-content flex flex-col md:flex-row justify-between items-center py-8">
                        <div class="mb-4 md:mb-0">
                            <div class="flex items-center space-x-2">
                                <div class="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
                                    <i data-feather="copy"></i>
                                </div>
                                <span class="text-lg font-medium">WhatsApp Wizardry</span>
                            </div>
                            <p class="text-sm mt-2">Clone WhatsApp accounts with magic ✨</p>
                        </div>
                        
                        <div class="footer-links flex flex-col items-center md:items-end">
                            <div class="flex space-x-4 mb-4">
                                <a href="#" class="footer-link">
                                    <i data-feather="github"></i>
                                </a>
                                <a href="#" class="footer-link">
                                    <i data-feather="twitter"></i>
                                </a>
                                <a href="#" class="footer-link">
                                    <i data-feather="facebook"></i>
                                </a>
                            </div>
                            <p class="text-xs">© 2023 WhatsApp Wizardry. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);