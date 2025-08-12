import type React from "react";
import type { Metadata } from "next";

import "./globals.css";
import { ProfileProvider } from "@/contexts/profile-context";

export const metadata: Metadata = {
    title: "Medical Professional Resume Builder",
    description:
        "Create professional, ATS-friendly resumes tailored for healthcare professionals",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <ProfileProvider>{children}</ProfileProvider>
            </body>
        </html>
    );
};