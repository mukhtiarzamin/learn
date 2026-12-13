# SubExpert public website checks

The `SubExpert-Public-Site.postman_collection.json` collection contains read-only HTTP checks for public pages on `https://demo.subexpert.com/`.

## Run the collection

1. In Postman, choose **Import** and select `SubExpert-Public-Site.postman_collection.json`.
2. Select the collection and run it with the Collection Runner.
3. Review each request's status, HTML content type, non-empty body, and page-specific text assertion.

The collection includes the home page, Help page and Get Started article, About Us, Privacy Policy, Terms of Use, and Contact page. All requests use `GET`; the collection does not sign in, submit contact messages, or submit assignments.

These are HTTP-level checks. Postman does not execute the website's JavaScript or validate visual interactions such as menu behavior, client-side search, or form validation. Test those separately in a browser.
