# Task 2 - hCaptcha Token Capture (Puppeteer)

## Overview
This project demonstrates capturing an hCaptcha token during browser execution using Puppeteer.

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Run the script:
```bash
node index.js
```

## What It Does

- Opens hCaptcha demo page in a visible browser
- Watches for token generation when you solve the captcha
- Captures the token from three sources:
  - Page form field (`h-captcha-response`)
  - Network request (POST data)
  - Network response
- Saves token to `token.txt`
- Copies token to clipboard
- Aborts outgoing requests containing the token to prevent consumption

## Token Storage

Captured tokens are automatically:
- Printed to console
- Appended to `token.txt`
- Copied to clipboard

## Notes

- Tokens are single-use and expire after verification
- This tool prevents the remote server from consuming the token by aborting the request
- The token is valid once captured and can be reused in a new session
