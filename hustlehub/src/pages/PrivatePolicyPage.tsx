import React from "react";
import "./PrivatePolicyPage.css"; // Import the corresponding CSS file

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="privacy-policy-page">
            <section className="privacy-policy-section">
                <h1>Privacy Policy</h1>
                <p>
                    At HustleHub, your privacy is our priority. This Privacy Policy outlines the types of personal information we collect, how we use it, and the steps we take to protect your data. By using our platform, you consent to the collection and use of your information as described in this policy.
                </p>

                <h2>1. Information We Collect</h2>
                <p>
                    We collect various types of personal information to provide and improve our services. This information may include:
                </p>
                <ul>
                    <li><strong>Personal Information:</strong> Name, email address, phone number, and other details that you provide when registering or using our services.</li>
                    <li><strong>Usage Information:</strong> Information about how you interact with our platform, including IP addresses, browser type, operating system, and pages you visit.</li>
                    <li><strong>Transaction Information:</strong> Payment details, billing addresses, and other transaction-related information when making or receiving payments on the platform.</li>
                </ul>

                <h2>2. How We Use Your Information</h2>
                <p>
                    We use the information we collect in the following ways:
                </p>
                <ul>
                    <li>To provide and maintain our services, including enabling clients to post projects and freelancers to bid on them.</li>
                    <li>To improve and personalize the user experience on the platform.</li>
                    <li>To process payments and manage contracts between clients and freelancers.</li>
                    <li>To communicate with users about updates, promotions, and customer support inquiries.</li>
                    <li>To monitor and analyze platform usage for performance and security purposes.</li>
                </ul>

                <h2>3. Data Sharing and Disclosure</h2>
                <p>
                    We do not sell, rent, or share your personal data with third parties without your consent, except in the following cases:
                </p>
                <ul>
                    <li><strong>Service Providers:</strong> We may share your data with trusted third-party service providers who help us deliver our services, such as payment processors or email marketing platforms. These providers are obligated to protect your information.</li>
                    <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities (e.g., a court or government agency).</li>
                    <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of all or part of our assets, your information may be transferred as part of the transaction.</li>
                </ul>

                <h2>4. Data Security</h2>
                <p>
                    We take the security of your personal information seriously and employ industry-standard security measures to protect it. However, no method of transmission over the internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.
                </p>

                <h2>5. Your Rights</h2>
                <p>
                    You have the following rights regarding your personal data:
                </p>
                <ul>
                    <li><strong>Access:</strong> You can request access to the personal information we hold about you.</li>
                    <li><strong>Correction:</strong> You can request that we correct any inaccuracies in your personal information.</li>
                    <li><strong>Deletion:</strong> You can request that we delete your personal information, subject to any legal obligations we may have.</li>
                    <li><strong>Opt-Out:</strong> You can opt-out of receiving marketing communications from us at any time.</li>
                </ul>

                <h2>6. Cookies</h2>
                <p>
                    We use cookies and similar technologies to enhance your experience on our platform. Cookies are small files stored on your device that allow us to track your activity and preferences. You can adjust your browser settings to refuse cookies or alert you when cookies are being used. However, disabling cookies may affect your ability to use certain features of our platform.
                </p>

                <h2>7. Third-Party Links</h2>
                <p>
                    Our platform may contain links to third-party websites or services that are not operated by us. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to review the privacy policies of any external websites before providing any personal information.
                </p>

                <h2>8. Changes to This Privacy Policy</h2>
                <p>
                    We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically for any updates.
                </p>

            </section>
        </div>
    );
};

export default PrivacyPolicyPage;
