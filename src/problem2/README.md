This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Introduction

The application is a currency swap form. It allows the user to swap one currency to another at live rates. 
 - Create a SwapForm component that allows the user to swap one currency to another at live rates. The input should be a number > 0 and the currency should be selected from a dropdown. The dropdown should be populated with the currencies from the API response (https://interview.switcheo.com/prices.json).
 - The message validation error should be displayed when the user inputs a number <= 0 or not a number.
 - The icon of the currency is displayed using from https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${currency}.svg.
 - The UI based on my design. The input and output should be displayed in a card with the currency icon and the currency name. When the user inputs the amount, the output should be displayed in the output card. Click swap button or swap icon to swap the currencies.

## Getting Started

First, run the development server:

Node v24.x and Next.js v16

```bash
npm install

npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
