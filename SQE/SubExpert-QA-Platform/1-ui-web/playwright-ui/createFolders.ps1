# Root Project Folder

$folders = @(

"config",
"config/environments",

"common",
"common/enums",
"common/dto",
"common/constants",
"common/interfaces",
"common/types",

"core",
"core/browser",
"core/context",
"core/pages",
"core/scenarios",
"core/validators",
"core/reporting",

"domains",
"domains/authentication",
"domains/authentication/pages",
"domains/authentication/locators",
"domains/authentication/validators",
"domains/authentication/services",

"domains/registration",
"domains/registration/pages",
"domains/registration/locators",
"domains/registration/validators",
"domains/registration/services",

"domains/profile",
"domains/profile/pages",
"domains/profile/locators",
"domains/profile/validators",
"domains/profile/services",

"fixtures",

"scenarios",

"testdata",
"testdata/generators",
"testdata/providers",
"testdata/json",
"testdata/csv",
"testdata/xml",

"utilities",

"validators",

"agents",

"tests",
"tests/smoke",
"tests/regression",
"tests/security",
"tests/integration",
"tests/e2e",

"reports",
"screenshots",
"videos",
"traces"
)

foreach ($folder in $folders)
{
    New-Item `
        -ItemType Directory `
        -Path $folder `
        -Force | Out-Null
}

Write-Host ""
Write-Host "Playwright Folder Structure Created Successfully"
Write-Host ""