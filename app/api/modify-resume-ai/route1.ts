// import { type NextRequest, NextResponse } from "next/server";
// import { groq } from "@ai-sdk/groq";
// import { generateText } from "ai";
// import { openai } from "@/lib/ai";

// export async function POST(request: NextRequest) {
//     try {
//         const { profile, templateId } = await request.json();

//         if (!profile) {
//             return NextResponse.json(
//                 { error: "Missing profile data" },
//                 { status: 400 }
//             );
//         }

//         const enhancedProfile = await enhanceResumeWithAI(profile, templateId);

//         return NextResponse.json({ modifiedProfile: enhancedProfile });
//     } catch (error) {
//         console.error("AI modification error:", error);
//         return NextResponse.json(
//             {
//                 error:
//                     error instanceof Error
//                         ? error.message
//                         : "Failed to enhance resume",
//             },
//             { status: 500 }
//         );
//     }
// }

// async function enhanceResumeWithAI(profile: any, templateId: string) {
//     const prompt = `Enhance this medical professional's resume data for maximum impact:

// PROFILE DATA:
// - Name: ${profile.firstName} ${profile.lastName}
// - Experience: ${profile.yearsOfExperience || 0} years
// - Specialization: ${profile.specialization || "General Medicine"}
// - Current Summary: ${profile.professionalSummary || "None provided"}
// - Education: ${
//         profile.education
//             ?.map((edu: any) => `${edu.degree} from ${edu.institution}`)
//             .join(", ") || "Not specified"
//     }
// - Work Experience: ${profile.workExperience?.length || 0} positions
// - Skills: Clinical: ${
//         profile.clinicalSkills?.join(", ") || "None"
//     }, Technical: ${profile.technicalSkills?.join(", ") || "None"}

// ENHANCEMENT REQUIREMENTS:
// 1. Improve professional summary to be more compelling and ATS-friendly
// 2. Enhance work experience descriptions with stronger action verbs and quantifiable achievements
// 3. Optimize skills list for medical professionals
// 4. Ensure content is appropriate for experience level (${
//         profile.yearsOfExperience <= 2
//             ? "beginner/fresh graduate"
//             : "experienced professional"
//     })
// 5. Make everything sound professional and impactful

// Return a JSON object with these enhanced fields:
// {
//   "professionalSummary": "enhanced summary",
//   "enhancedWorkExperience": [array of enhanced work experiences with better descriptions],
//   "optimizedClinicalSkills": [array of relevant clinical skills],
//   "optimizedTechnicalSkills": [array of relevant technical skills]
// }`;

//     const completions = await openai.chat.completions.create({
//         messages: [{ role: "system", content: prompt }],
//         model: "deepseek-chat",
//     });

//     try {
//         let message = completions.choices[0].message.content;
//         if (!message) return profile;

//         if (message.startsWith("```json")) message = message.replaceAll("```json", "");
//         message = message.replaceAll("```", "");
        
//         const enhancements = JSON.parse(message);
//         return {
//             ...profile,
//             professionalSummary:
//                 enhancements.professionalSummary || profile.professionalSummary,
//             workExperience:
//                 enhancements.enhancedWorkExperience || profile.workExperience,
//             clinicalSkills:
//                 enhancements.optimizedClinicalSkills || profile.clinicalSkills,
//             technicalSkills:
//                 enhancements.optimizedTechnicalSkills ||
//                 profile.technicalSkills,
//         };
//     } catch (parseError) {
//         // Fallback to original profile if parsing fails
//         console.error("Failed to parse AI response:", parseError);
//         return profile;
//     }
// }
