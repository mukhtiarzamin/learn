# SubExpert Help Module – JMeter Automation Testing

## 1. Project Overview

This project contains automated test cases created using **Apache JMeter** to test the SubExpert Help Module.

The purpose of this project is to check whether the Help page loads correctly, displays a valid response, responds within an acceptable time, and returns the expected HTTP response code and content type.

**Website Under Test:**

https://subexpert.com/Help/HelpDetails/Help/Get-Started

**Testing Tool:** Apache JMeter  
**Testing Type:** Web Application Functional and Performance Testing

---

## 2. Requirements

Before running the test cases, make sure you have:

- Java installed on your computer.
- Apache JMeter installed.
- The JMeter test plan file (`.jmx`) downloaded from this repository.

---

## 3. How to Run the Test Cases

Follow these steps to execute the automated tests:

### Step 1: Download the Project

1. Open this GitHub repository.
2. Click the **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file to your computer.

### Step 2: Open Apache JMeter

1. Open the folder where Apache JMeter is installed.
2. Open the `bin` folder.
3. Double-click `jmeter.bat`.
4. Wait for the JMeter application to open.

### Step 3: Open the Test Plan

1. In JMeter, click **File → Open**.
2. Browse to the extracted project folder.
3. Select the `.jmx` test plan file.
4. Click **Open**.

### Step 4: Run the Tests

1. Make sure the Thread Group is enabled.
2. Click the green **Start** button in the JMeter toolbar.
3. JMeter will execute all five test cases.
4. Wait for the execution to finish.

### Step 5: View the Results

Select **View Results Tree** to inspect individual requests.

You can check:
- Response code and response message.
- Response time.
- Response headers.
- Response data returned by the website.
- Whether any assertion failed.

Select **Assertion Results** to review assertion failures, if any.

---

## 4. Explanation of Test Cases

All five test cases send HTTP GET requests to the SubExpert Help Module URL. Each test case checks a different aspect of the website.

### TC_001 – Verify Help Page Loads Successfully

**Purpose:** To check whether the Help page opens successfully.

**How it works:**
- Sends an HTTP GET request to the Help page.
- Receives the server response.
- Checks the response status and error information in JMeter.

**Expected Result:**
- HTTP response code: `200`
- Response message: `OK`
- Error count: `0`

### TC_002 – Verify Help Page Content

**Purpose:** To check whether the server returns HTML content.

**How it works:**
- Sends a GET request to the Help page.
- Uses a Response Assertion.
- Checks whether the response body contains the word `html`.

**Expected Result:**
The response body should contain `html`, and the assertion should pass.

### TC_003 – Verify Help Page Response Time

**Purpose:** To check how quickly the Help page responds.

**How it works:**
- Sends a GET request to the Help page.
- Uses a Duration Assertion.
- Sets the maximum acceptable response time to `5000 milliseconds`.

**Expected Result:**
The request should complete within 5000 milliseconds (5 seconds).

### TC_004 – Verify HTTP Response Code

**Purpose:** To verify that the server returns the correct HTTP status code.

**How it works:**
- Sends a GET request to the Help page.
- Uses a Response Assertion.
- Checks the Response Code field.
- Compares the received response code with `200`.

**Expected Result:**
The response code should be `200 OK`.

### TC_005 – Verify Content Type

**Purpose:** To check whether the server returns HTML content.

**How it works:**
- Sends a GET request to the Help page.
- Uses a Response Assertion.
- Checks the Response Headers.
- Searches for `Content-Type: text/html`.

**Expected Result:**
The response headers should contain `Content-Type: text/html`.

---

## 5. Test Execution Settings

The Thread Group is configured with the following settings:

| Setting | Value |
|---|---|
| Number of Threads (Users) | 1 |
| Ramp-Up Period | 1 second |
| Loop Count | 1 |

This means one virtual user executes the test cases once.

---

## 6. Understanding Test Results

After execution, JMeter displays the results of each request.

Some important fields include:

| Field | Meaning |
|---|---|
| Sample Time | Time taken to complete the request |
| Response Code | HTTP status returned by the server |
| Response Message | Server response message |
| Error Count | Number of errors recorded |
| Response Data | Content returned by the server |
| Assertion Result | Indicates whether the configured condition passed or failed |

A test case is considered successful when its configured checks pass.

**Note:** Actual results may vary depending on server availability, network connection, and website response time.

---

## 7. Project Structure

The JMeter test plan contains:

- **Thread Group:** Controls the execution settings.
- **TC_001:** Verifies that the Help page loads.
- **TC_002:** Verifies the response content.
- **TC_003:** Checks response time.
- **TC_004:** Verifies the HTTP response code.
- **TC_005:** Verifies the response content type.
- **View Results Tree:** Displays detailed request and response information.
- **Assertion Results:** Displays assertion failures.

---

## 8. Conclusion

This project demonstrates how Apache JMeter can be used to automate web application testing.

Five test cases have been created to check the availability, response content, response time, HTTP status code, and content type of the SubExpert Help Module.

The test results help identify whether the website responds according to the expected conditions.