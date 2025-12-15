# 🚨 RCPD Crime Reporting System

This is an interactive and customized crime reporting system designed for the Red Roleplay Police Department (RCPD). The system provides a clean, efficient user interface for submitting reports and immediately sends the data to Discord via Webhook in a highly structured format.

---

## ✨ Key Features

* **Professional Dark Theme:** A modern, eye-friendly user interface utilizing the custom Poppins font.
* **Accessibility Enhancements:** Clear `focus` effects for all interactive elements and keyboard users.
* **Label Focus Fix (JavaScript Solution):** Solves the common CSS limitation of not being able to style the previous sibling element. The correct Label is now styled upon input focus using a custom JavaScript class.
* **Custom Discord Embed Format:** All report data is sent to a Discord Webhook using a detailed, descriptive embed format (Full Description Embed) to match the desired visual style.
* **Local Report Preview:** A simplified version of the report is displayed immediately in the "Crime Reports" section after successful submission.
* **Responsive Design:** Optimized layout for viewing on both desktop and mobile devices.

---

## 🛠️ Technical Structure

This project is built on standard web development fundamentals:

* **HTML (index.html):** Provides the overall structure for the form and sections.
* **CSS (style.css):** Responsible for all visual styling, responsiveness, glow effects, and micro-animations.
* **JavaScript (script.js):** Manages the Webhook submission logic, implements the Label Focus Fix, and handles local report display.

---

## 🚀 Quick Setup Guide

To ensure the system is fully operational, follow these steps:

### 1. Webhook Configuration

1.  Open the `script.js` file.
2.  Update the `webhookUrl` variable with your specific Discord Webhook URL:

    ```javascript
    // In script.js
    const webhookUrl = "[https://discord.com/api/webhooks/1422587095163338754/uaxd855QXemgZR_lrITE01xL-0-zVWNdTi11mCCwzJRBI9I2SYrsP0TBf2cbXczwiCGv](https://discord.com/api/webhooks/1422587095163338754/uaxd855QXemgZR_lrITE01xL-0-zVWNdTi11mCCwzJRBI9I2SYrsP0TBf2cbXczwiCGv)"; 
    ```

### 2. Custom Font Setup

To ensure the custom Poppins font is displayed correctly, verify that the font link is present in the `<head>` section of `index.html`:

```html
<link href="[https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap](https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap)" rel="stylesheet">
