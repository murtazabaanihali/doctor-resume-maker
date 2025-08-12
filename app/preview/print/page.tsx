"use client";

import { TemplateRenderer } from "@/components/template-renderer";
import { useProfile } from "@/contexts/profile-context";

const PrintResumePage = ({
    searchParams,
}: {
    searchParams: { templateId: string };
}) => {
    const { currentProfile } = useProfile();

    return (
        <div className="p-4 sm:p-6">
            <TemplateRenderer
                templateId={searchParams.templateId || "medical-modern"}
                profile={currentProfile}
            />
        </div>
    );
};

export default PrintResumePage;
