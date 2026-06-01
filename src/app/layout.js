import './globals.css'
import ScrollAnimation from '@/components/ScrollAnimation'

export const metadata = {
  title: 'CUDDLE CREW - Where Little Hearts Grow',
  description: 'Where tiny hands discover, bright minds blossom, and every giggle is a step towards greatness!',
  keywords: 'preschool, kindergarten, early childhood education, childcare, daycare',
  viewport: 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
      </head>
      <body className="font-nunito bg-soft-gray text-text-dark overflow-x-hidden">
        <ScrollAnimation />
        {children}
      </body>
    </html>
  )
}