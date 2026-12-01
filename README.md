# hudl-login-automation



### **Overview**



This project contains an automated test suite for validating the Hudl login workflow using Playwright and TypeScript.



The suite focuses on validating the login experience, including:



* Login page navigation and rendering
* Email submission and validation
* Password entry and authentication
* Password visibility toggle
* Login error handling
* Navigation through the authentication workflow





### **Prerequisites**



Before running the project, ensure you have the following installed:



* Node.js (LTS recommended)
* npm (included with Node.js)
* Git





### **Installation**



1. Clone the repository using git command cli:
git clone repository-url
2. Navigate into the project directory:
cd project-directory
3. Install project dependencies:
npm install
4. Install Playwright browsers:
npx playwright install





### **Configuration**



Test credentials should be configured separately from the test code.



Create a .env file in the project root following the format:



&#x09;HUDL\_USERNAME=your-test-email

&#x09;HUDL\_PASSWORD=your-test-password



Ensure .env is included in .gitignore to prevent credentials from being committed.





### **Running Tests**



Run the entire test suite:



&#x09;npx playwright test



Run tests in headed mode (visible browser):



&#x09;npx playwright test --headed



Run tests in a specific browser:



&#x09;npx playwright test --project=chromium



Run a specific test file:



&#x09;npx playwright test tests/login.spec.ts





### **Viewing Test Results**



Generate and open the HTML test report:



&#x09;npx playwright show-report



The report provides test execution results, including passed and failed tests, execution times, and failure details.

### 



### **Future Tests**



The following areas could be explored in future iterations to expand test coverage:



* *Rate Limiting / Failed Attempts*: Validate account lockout behavior, rate limits, and responses to repeated failed login attempts.
* *Security / Input Sanitization*: Test handling of malformed input, unexpected characters, and potentially malicious input.
* *Social Login Redirects*: Verify that social login buttons redirect to their respective authentication providers.
* *Elevated User Login*: Validate authentication behavior and access for users with elevated permissions or different levels of user.
* *UI/UX Refinements*: Expand coverage of visual elements, usability, responsiveness, and user interaction.
* *Forgot Password workflow*: Validate the password recovery process.
* *Create Account workflow*: Validate the account registration process.





### **Notes**



Possible Vulnerability (Apologies if this is already known behavior or an intentional design decision)



&#x20;   Logging in with valid email of an existing user but invalid password returns validation string "Your email or password is incorrect. Try again."

&#x20;   Logging in with valid email of a non-existent user but invalid password returns validation string "Incorrect username or password."

