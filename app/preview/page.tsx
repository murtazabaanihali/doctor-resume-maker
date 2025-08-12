"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useReactToPrint } from "react-to-print";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TemplateRenderer } from "@/components/template-renderer";
import {
    ArrowLeft,
    Download,
    Edit,
    Eye,
    Printer,
    Loader2,
    Sparkles,
} from "lucide-react";
import { useProfile } from "@/contexts/profile-context";

export default function PreviewPage() {
    const router = useRouter();
    const [templateId, setTemplateId] = useState("medical-modern");
    const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
    const [isModifyingWithAI, setIsModifyingWithAI] = useState(false);

    const { currentProfile, isLoading, updateProfile } = useProfile();

    const resumeContaciner = useRef<any>();
    const reactToPrintFn = useReactToPrint({ contentRef: resumeContaciner });

    const templates = [
        {
            id: "medical-modern",
            name: "Medical Modern",
            description: "modern blue theme with sidebar",
        },
        {
            id: "clinical-classic",
            name: "Clinical Classic",
            description: "traditional academic format",
        },
        {
            id: "professional-sidebar",
            name: "Professional Sidebar",
            description: "sidebar with photo and skills",
        },
        {
            id: "medical-executive",
            name: "Medical Executive",
            description: "executive style with emerald theme",
        },
        {
            id: "academic-research",
            name: "Academic Research",
            description: "research-focused with indigo theme",
        },
    ];

    const handlePrint = async () => {
        reactToPrintFn();
    };

    const handleModifyWithAI = async () => {
        alert("This is not implemented yet, until i have enough budget to invest.")
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                onClick={() => router.back()}
                                className="flex items-center gap-2"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back
                            </Button>
                            <div>
                                <h1 className="text-xl font-semibold text-gray-900">
                                    Resume Preview
                                </h1>
                                <p className="text-sm text-gray-600">
                                    Dr. {currentProfile.firstName}{" "}
                                    {currentProfile.lastName} •{" "}
                                    {
                                        templates.find(
                                            (t) => t.id === templateId
                                        )?.name
                                    }
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleModifyWithAI}
                                disabled={isModifyingWithAI}
                                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0 hover:from-purple-600 hover:to-blue-600"
                            >
                                {isModifyingWithAI ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Enhancing...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-4 h-4 mr-2" />
                                        Modify with AI
                                    </>
                                )}
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => router.push("/")}
                            >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Profile
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handlePrint}
                                disabled={isGeneratingPDF}
                                className="bg-transparent"
                            >
                                {isGeneratingPDF ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Preparing...
                                    </>
                                ) : (
                                    <>
                                        <Printer className="w-4 h-4 mr-2" />
                                        Print Resume
                                    </>
                                )}
                            </Button>
                            <Button
                                size="sm"
                                onClick={handlePrint}
                                disabled={isGeneratingPDF}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                {isGeneratingPDF ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Download className="w-4 h-4 mr-2" />
                                        Download PDF
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
                    <div className="lg:w-80 space-y-6">
                        <Card>
                            <CardContent className="p-6">
                                <h3 className="text-lg font-semibold mb-4">
                                    Choose Template
                                </h3>
                                <p className="text-sm text-gray-600 mb-4">
                                    Select a different template style
                                </p>
                                <div className="space-y-3">
                                    {templates.map((template) => (
                                        <div
                                            key={template.id}
                                            className={`p-3 border rounded-lg cursor-pointer transition-all ${
                                                templateId === template.id
                                                    ? "border-blue-500 bg-blue-50"
                                                    : "border-gray-200 hover:border-gray-300"
                                            }`}
                                            onClick={() =>
                                                setTemplateId(template.id)
                                            }
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h4 className="font-medium">
                                                        {template.name}
                                                    </h4>
                                                    <p className="text-sm text-gray-500">
                                                        {template.description}
                                                    </p>
                                                </div>
                                                {templateId === template.id && (
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-6">
                                <h3 className="text-lg font-semibold mb-4">
                                    AI Enhancement
                                </h3>
                                <Button
                                    onClick={handleModifyWithAI}
                                    disabled={isModifyingWithAI}
                                    className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                                >
                                    {isModifyingWithAI ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Enhancing...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-4 h-4 mr-2" />
                                            Modify with AI
                                        </>
                                    )}
                                </Button>
                                <p className="text-sm text-gray-600 mt-2">
                                    AI will enhance your professional summary,
                                    work descriptions, and skills for better
                                    impact.
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-6">
                                <h3 className="text-lg font-semibold mb-4">
                                    Export Options
                                </h3>
                                <div className="space-y-2">
                                    <Button
                                        variant="outline"
                                        onClick={handlePrint}
                                        disabled={isGeneratingPDF}
                                        className="w-full justify-start bg-transparent"
                                    >
                                        <Printer className="w-4 h-4 mr-2" />
                                        Print Resume
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={handlePrint}
                                        disabled={isGeneratingPDF}
                                        className="w-full justify-start bg-transparent"
                                    >
                                        <Download className="w-4 h-4 mr-2" />
                                        Download PDF
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="flex-1">
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                            <div className="p-4 bg-gray-50 border-b flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <Eye className="w-4 h-4 text-gray-600" />
                                    <span className="text-sm font-medium text-gray-700">
                                        Live Preview
                                    </span>
                                </div>
                                <div className="text-xs text-gray-500">
                                    This is how your resume will appear when
                                    printed or exported
                                </div>
                            </div>
                            <div className="p-4 sm:p-6" ref={resumeContaciner}>
                                <TemplateRenderer
                                    templateId={templateId}
                                    profile={currentProfile}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
