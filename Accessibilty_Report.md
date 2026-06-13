## Accessibility Testing Scope
This report contains issues identified by manually reviewing the UI of index.html

## Accessibility & Functional Issues
## Full Name Input Field
1. No minimum or maximum character length validation is defined.
2. Missing name and id attributes, which affects form structure and accessibility.
3. No proper <label> is associated with the input field, making it difficult for screen readers.
## Email Input Field
1. No minimum or maximum character length validation is defined.
2. Invalid email formats (e.g. @gmail, @yahoo) are accepted without validation errors.
3. Missing name and id attributes.
Incorrect input type used: type="text" instead of type="email", preventing built-in browser validation and email keyboard optimization.
## Description / Message Box
1. No minimum or maximum character length validation is defined.
2. Missing label association for accessibility.
3. No guidance or validation rules for user input.
## Done Button
1. Button is active even when no data is entered, due to missing validation logic.
2. No action occurs on click because submitForm() function is not defined.
3. Uses onclick="submitForm()", but function is not implemented.
4. Button type is button instead of submit, preventing form submission behavior.

## BUG Report:
BUG-1: Email field lacks proper validation and correct input type

## Description

The email input field does not enforce proper email validation and is incorrectly configured as a text input.

Current implementation:

<input type="text" placeholder="Email">

## Issues Identified
Accepts invalid email formats (e.g. missing domain like @gmail)
Missing name and id attributes
No minimum or maximum length validation

## Steps to Reproduce
1. Open the contact page (index.html)
2. Locate the Email input field
3. Enter invalid email formats such as:
    testgmail
    @gmail
    abc@
4. Click the “Done” button

## Actual Result
The form accepts invalid email formats
No validation error is shown
No restriction on incorrect email input

## Expected Result
The system should reject invalid email formats
Browser should show validation error for incorrect email
Input should use proper email validation rules

## Severity & Priority
Severity: High
Priority: High

## Impact
Users can submit invalid email addresses
Reduces data quality
Breaks form usability and accessibility standards