# SubExpert Learn module checks

The `SubExpert-Learn-Module.postman_collection.json` collection contains read-only checks for the Learn course catalog and the SQE Labs course page on `https://demo.subexpert.com/`.

## Run the collection

1. In Postman, choose **Import** and select `SubExpert-Learn-Module.postman_collection.json`.
2. Select the collection and run it with the Collection Runner.
3. Review the HTTP status, HTML content, and Learn-specific assertions.

From the repository root, the same collection can be run with Newman:

```powershell
npx.cmd --yes newman@latest run "SQE\SubExpert-QA-Platform\2-api-testing\postman\SubExpert-Learn-Module.postman_collection.json" --timeout-request 20000
```

The collection has five named test cases across two `GET` requests: the course catalog and the SQE Labs course page. It does not store credentials or change account/course data. These are HTTP-level checks; they do not click the Learn menu or validate client-side interactions in a browser.
