export function template(username: string, otp: string, subject: string): string {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <meta http-equiv="X-UA-Compatible" content="IE=edge">
            <title>${subject}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    margin: 0;
                    padding: 20px;
                    min-height: 100vh;
                }
                
                .wrapper {
                    max-width: 600px;
                    margin: 0 auto;
                }
                
                .container {
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
                    overflow: hidden;
                }
                
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    padding: 40px 20px;
                    text-align: center;
                    color: #ffffff;
                }
                
                .header-logo {
                    font-size: 28px;
                    font-weight: 700;
                    letter-spacing: -0.5px;
                    margin-bottom: 10px;
                }
                
                .header-subtitle {
                    font-size: 14px;
                    opacity: 0.9;
                    font-weight: 400;
                    letter-spacing: 0.5px;
                }
                
                .content {
                    padding: 40px 30px;
                }
                
                .greeting {
                    font-size: 16px;
                    color: #333333;
                    margin-bottom: 20px;
                    line-height: 1.6;
                }
                
                .greeting strong {
                    color: #667eea;
                }
                
                .description {
                    font-size: 15px;
                    color: #555555;
                    line-height: 1.8;
                    margin-bottom: 30px;
                }
                
                .otp-section {
                    background: linear-gradient(135deg, #f5f7ff 0%, #f0f4ff 100%);
                    border: 2px solid #667eea;
                    border-radius: 8px;
                    padding: 30px;
                    text-align: center;
                    margin: 30px 0;
                }
                
                .otp-label {
                    font-size: 12px;
                    color: #888888;
                    text-transform: uppercase;
                    letter-spacing: 1.5px;
                    font-weight: 600;
                    margin-bottom: 15px;
                    display: block;
                }
                
                .otp-code {
                    font-size: 32px;
                    font-weight: 700;
                    color: #667eea;
                    letter-spacing: 4px;
                    font-family: 'Courier New', monospace;
                    word-spacing: 10px;
                }
                
                .otp-timer {
                    font-size: 12px;
                    color: #ff6b6b;
                    margin-top: 15px;
                    font-weight: 500;
                }
                
                .divider {
                    height: 1px;
                    background-color: #eeeeee;
                    margin: 30px 0;
                }
                
                .info-box {
                    background-color: #f9f9f9;
                    border-left: 4px solid #667eea;
                    padding: 15px 20px;
                    margin: 20px 0;
                    border-radius: 4px;
                    font-size: 14px;
                    color: #666666;
                    line-height: 1.6;
                }
                
                .info-box strong {
                    color: #333333;
                }
                
                .footer-content {
                    color: #555555;
                    font-size: 14px;
                    line-height: 1.8;
                    margin-bottom: 30px;
                }
                
                .footer-content a {
                    color: #667eea;
                    text-decoration: none;
                    font-weight: 500;
                }
                
                .footer-content a:hover {
                    text-decoration: underline;
                }
                
                .divider-footer {
                    height: 1px;
                    background-color: #eeeeee;
                    margin: 30px 0;
                }
                
                .footer {
                    background-color: #f9f9f9;
                    padding: 30px;
                    text-align: center;
                    border-top: 1px solid #eeeeee;
                }
                
                .footer-text {
                    font-size: 13px;
                    color: #888888;
                    line-height: 1.8;
                }
                
                .footer-text strong {
                    color: #667eea;
                }
                
                .social-links {
                    margin-top: 20px;
                    padding-top: 20px;
                    border-top: 1px solid #eeeeee;
                }
                
                .social-links a {
                    display: inline-block;
                    margin: 0 10px;
                    color: #667eea;
                    text-decoration: none;
                    font-size: 12px;
                }
                
                .copyright {
                    font-size: 11px;
                    color: #aaaaaa;
                    margin-top: 15px;
                }
                
                @media (max-width: 600px) {
                    .content {
                        padding: 25px 20px;
                    }
                    
                    .otp-code {
                        font-size: 28px;
                        letter-spacing: 2px;
                    }
                    
                    .header {
                        padding: 30px 20px;
                    }
                    
                    .footer {
                        padding: 20px;
                    }
                }
            </style>
        </head>
        <body>
            <div class="wrapper">
                <div class="container">
                    <!-- Header -->
                    <div class="header">
                        <div class="header-logo">Route Academy</div>
                        <div class="header-subtitle">Email Verification</div>
                    </div>
                    
                    <!-- Content -->
                    <div class="content">
                        <p class="greeting">Hello <strong>${username}</strong>,</p>
                        
                        <p class="description">
                            Welcome to Route Academy! To complete your email verification and secure your account, please use the One-Time Password (OTP) below:
                        </p>
                        
                        <!-- OTP Section -->
                        <div class="otp-section">
                            <span class="otp-label">Your Verification Code</span>
                            <div class="otp-code">${otp}</div>
                            <div class="otp-timer">⏱️ Valid for 10 minutes</div>
                        </div>
                        
                        <!-- Instructions -->
                        <div class="info-box">
                            <strong>📝 How to use:</strong> Enter this code in the verification field on our website to confirm your email address and activate your account.
                        </div>
                        
                        <!-- Additional Info -->
                        <div class="footer-content">
                            <p style="margin-bottom: 15px;">
                                🔒 <strong>Security Note:</strong> Never share this code with anyone. Route Academy staff will never ask for your OTP.
                            </p>
                            <p>
                                If you did not create this account, please <a href="#">contact our support team</a> immediately.
                            </p>
                        </div>
                    </div>
                    
                    <!-- Footer -->
                    <div class="footer">
                        <div class="footer-text">
                            <p style="margin-bottom: 15px;">
                                Best regards,<br>
                                <strong>Route Academy Team</strong>
                            </p>
                            <p>Questions? Visit our <a href="#">Help Center</a></p>
                        </div>
                        
                        <div class="social-links">
                            <a href="#">Twitter</a>
                            <a href="#">Facebook</a>
                            <a href="#">LinkedIn</a>
                        </div>
                        
                        <p class="copyright">
                            © 2024 Route Academy. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </body>
        </html>
    `;
}
