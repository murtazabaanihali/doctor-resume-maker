import { type NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/ai";

export async function POST(request: NextRequest) {
    try {
        const { field, profile, context } = await request.json();

        let prompt = "";

        switch (field) {
            case "professionalSummary":
                prompt = createProfessionalSummaryPrompt(profile);
                break;
            case "workResponsibilities":
                prompt = createWorkResponsibilitiesPrompt(profile, context);
                break;
            default:
                throw new Error("Unsupported field");
        }

        const completions = await openai.chat.completions.create({
            messages: [
                { role: "system", content: prompt },
            ],
            model: "deepseek-chat",
        });

        return NextResponse.json({ content: completions.choices[0].message.content });
    } catch (error) {
        console.error("AI content generation error:", error);
        return NextResponse.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Failed to generate content",
            },
            { status: 500 }
        );
    }
}

function createProfessionalSummaryPrompt(profile: any): string {
    const experience = profile.yearsOfExperience || 0;
    const specialization =
        profile.specialization?.replace("-", " ") || "medical professional";
    const education = profile.education?.[0];
    const isBeginnerOrFresh = experience <= 2;
    const languages =
        profile.languages
            ?.map((lang: any) => `${lang.language} (${lang.proficiency})`)
            .join(", ") || "";

    return `Create a professional summary for a ${specialization} with the following details:
- Name: ${profile.firstName} ${profile.lastName}
- Years of Experience: ${experience} years
- Specialization: ${specialization}
- Education: ${education?.degree || "MBBS"} from ${
        education?.institution || "medical college"
    }
- Career Level: ${
        isBeginnerOrFresh
            ? "Fresh graduate/Beginner"
            : "Experienced professional"
    }
${languages ? `- Languages: ${languages}` : ""}
- Clinical Skills: ${
        profile.clinicalSkills?.slice(0, 3).join(", ") ||
        "General medical skills"
    }
- Technical Skills: ${
        profile.technicalSkills?.slice(0, 3).join(", ") ||
        "Basic computer skills"
    }

${
    isBeginnerOrFresh
        ? "Focus on: academic achievements, clinical training, eagerness to learn, foundational skills, and career aspirations. Mention MBBS/NEET background if applicable."
        : "Focus on: clinical expertise, patient care experience, leadership skills, and professional achievements."
}

Write a compelling 3-4 sentence professional summary that would be perfect for a medical resume. Make it ATS-friendly and professional.
And dont use any markdown format like * or anything else
`;
}

function createWorkResponsibilitiesPrompt(
    profile: any,
    workIndex: string
): string {
    const work = profile.workExperience?.[Number.parseInt(workIndex)];
    if (!work) return "";

    return `Generate 4-6 professional work responsibilities for a medical professional with these details:
- Position: ${work.position}
- Institution: ${work.institution}
- Duration: ${work.startDate} to ${work.endDate || "Present"}
- Years of Experience: ${profile.yearsOfExperience || 0} years
- Specialization: ${
        profile.specialization?.replace("-", " ") || "general medicine"
    }
- Clinical Skills: ${
        profile.clinicalSkills?.slice(0, 5).join(", ") ||
        "General clinical skills"
    }
- Languages: ${
        profile.languages?.map((lang: any) => lang.language).join(", ") ||
        "English"
    }

Create bullet points that:
1. Start with strong action verbs (Managed, Conducted, Performed, etc.)
2. Include specific medical responsibilities relevant to the position
3. Are ATS-friendly and professional
4. Reflect the experience level appropriately
5. Include patient care, clinical skills, and collaboration aspects
6. Incorporate multilingual capabilities if applicable

Return only the bullet points, one per line, without bullet symbols. And dont use any markdown format like * or anything else`;
}
