# hudl-login-automation
Playwright automated test framework for the Hudl login page, written in Typescript.

Future tests:

-Rate limit/Failed attempts
-Security/Sanitized Input
-Redirect of Social login buttons
-Elevated user login
-More fine tuning on UI/UX
-Forgot Password login flow
-Create Account login flow

Notes:

-Possible Vulnerability
    Valid email of an existing user but invalid password returns validation string "Your email or password is incorrect. Try again."
    Valid email of a non-existent user but invalid password returns validation string "Incorrect username or password."