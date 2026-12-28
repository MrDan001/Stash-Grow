import type { Metadata } from "next";import "./globals.css";
export const metadata:Metadata={title:"Stash & Grow Savings Club | Little by Little, A Lot Adds Up",description:"Explore savings options and learn how Stash & Grow Savings Club works."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}