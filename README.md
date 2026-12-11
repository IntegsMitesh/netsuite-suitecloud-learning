
# NetSuite SuiteCloud Learning

A hands-on learning repository for Oracle NetSuite SuiteCloud development.

## Technology Stack

- NetSuite SuiteCloud Development Framework (SDF)
- SuiteScript 2.1
- SuiteCloud CLI for Node.js
- SuiteCloud Extension for VS Code
- Java JDK 21
- Node.js 24 LTS
- Git and GitHub

## Project Type

Account Customization Project (ACP)

## Local Development Setup

```powershell
fnm use 24.24.0
Use-Java21
```

## Validation

```powershell
suitecloud project:validate
```

## Project Structure

- src/AccountConfiguration
- src/FileCabinet
- src/Objects
- src/Translations
- src/manifest.xml
- src/deploy.xml

## Development Guidelines

- Use SuiteScript 2.1.
- Follow Oracle SDF conventions.
- Validate before deployment.
- Use Git for version control.
- Never commit authentication credentials.
- Use an approved Sandbox for development and testing.
