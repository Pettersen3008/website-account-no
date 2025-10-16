# Norwegian Account Number Generator

A Next.js web application for generating and validating Norwegian bank account numbers using the MOD-11 algorithm.

## Features

- **Generate**: Create random valid Norwegian account numbers
- **Validate**: Check if an account number is valid
- **Format**: Display numbers in the standard XXXX.XX.XXXXX format
- **Copy to Clipboard**: Easily copy generated numbers
- **Dark Mode**: Supports light and dark themes
- **Responsive**: Works on desktop and mobile devices

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful, accessible components
- **Vercel** - Deployment platform

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm start
```

## Deploy to Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/pettersen3008/website-account-no)

## How MOD-11 Works

Norwegian bank account numbers consist of 11 digits where the last digit is a check digit calculated using the MOD-11 algorithm:

1. The first 10 digits are multiplied by weights `[5, 4, 3, 2, 7, 6, 5, 4, 3, 2]`
2. The sum is divided by 11 to get the remainder
3. Check digit = 11 - remainder (or 0 if remainder is 0)

## License

MIT
