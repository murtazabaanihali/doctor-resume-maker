import type { DoctorProfile } from "@/types/doctor";
import {
    Mail,
    Phone,
    MapPin,
    GraduationCap,
    Briefcase,
    Award,
    Users,
    Globe,
    User,
} from "lucide-react";

interface ProfessionalSidebarTemplateProps {
    profile: DoctorProfile;
}

export function ProfessionalSidebarTemplate({
    profile,
}: ProfessionalSidebarTemplateProps) {
    return (
        <div className="max-w-[210mm] mx-auto bg-white shadow-lg print:shadow-none min-h-[297mm] print:min-h-0">
            <div className="flex min-h-full">
                {/* Left Sidebar */}
                <div className="w-[35%] bg-gradient-to-b from-slate-800 to-slate-900 text-white p-6 space-y-6">
                    {/* Profile Photo */}
                    <div className="text-center">
                        {profile.profileImage ? (
                            <img
                                src={profile.profileImage || "/placeholder.svg"}
                                alt={`Dr. ${profile.firstName} ${profile.lastName}`}
                                className="w-28 h-28 rounded-xl mx-auto object-cover border-4 border-white shadow-lg"
                            />
                        ) : (
                            <div className="w-28 h-28 rounded-xl mx-auto bg-slate-600 flex items-center justify-center border-4 border-white shadow-lg">
                                <User className="w-12 h-12 text-white" />
                            </div>
                        )}
                        <h1 className="text-xl font-bold mt-4 text-white">
                            DR. {profile.firstName?.toUpperCase()} {profile.lastName?.toUpperCase()}
                        </h1>
                        <p className="text-slate-300 text-sm capitalize mt-1">
                            {profile.specialization?.replace("-", " ") || "Medical Professional"}
                        </p>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-600 tracking-wider">
                            CONTACT
                        </h3>
                        <div className="space-y-3 text-xs">
                            {profile.email && (
                                <div className="flex items-start gap-3">
                                    <Mail className="w-4 h-4 text-slate-300 mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-200 break-all leading-relaxed">
                                        {profile.email}
                                    </span>
                                </div>
                            )}
                            {profile.phone && (
                                <div className="flex items-center gap-3">
                                    <Phone className="w-4 h-4 text-slate-300 flex-shrink-0" />
                                    <span className="text-slate-200">
                                        {profile.phone}
                                    </span>
                                </div>
                            )}
                            {(profile.city || profile.state) && (
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 text-slate-300 mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-200 leading-relaxed">
                                        {profile.city}
                                        {profile.city && profile.state && ", "}
                                        {profile.state}
                                    </span>
                                </div>
                            )}
                            {profile.address && (
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 text-slate-300 mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-200 leading-relaxed">
                                        {profile.address}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Clinical Skills */}
                    {profile.clinicalSkills && profile.clinicalSkills.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-600 tracking-wider">
                                CLINICAL EXPERTISE
                            </h3>
                            <div className="space-y-2">
                                {profile.clinicalSkills.slice(0, 8).map((skill, index) => (
                                    <div key={index} className="flex items-start gap-2 text-xs">
                                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                                        <span className="text-slate-200 leading-relaxed">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Technical Skills */}
                    {profile.technicalSkills && profile.technicalSkills.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-600 tracking-wider">
                                TECHNICAL SKILLS
                            </h3>
                            <div className="space-y-2">
                                {profile.technicalSkills.slice(0, 6).map((skill, index) => (
                                    <div key={index} className="flex items-start gap-2 text-xs">
                                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                                        <span className="text-slate-200 leading-relaxed">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Languages */}
                    {profile.languages && profile.languages.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-600 tracking-wider">
                                LANGUAGES
                            </h3>
                            <div className="space-y-3">
                                {profile.languages.map((language, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Globe className="w-3 h-3 text-slate-300 flex-shrink-0" />
                                        <div className="flex-1 text-xs">
                                            <div className="text-slate-200 font-medium">{language.language}</div>
                                            <div className="text-slate-400 text-xs">{language.proficiency}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Additional Details */}
                    {(profile.specialization || profile.yearsOfExperience !== undefined) && (
                        <div>
                            <h3 className="text-sm font-bold text-white mb-4 pb-2 border-b border-slate-600 tracking-wider">
                                DETAILS
                            </h3>
                            <div className="space-y-3 text-xs">
                                {profile.yearsOfExperience !== undefined && (
                                    <div>
                                        <span className="text-slate-300 font-medium block">Experience</span>
                                        <span className="text-slate-200">
                                            {profile.yearsOfExperience} {profile.yearsOfExperience === 1 ? "year" : "years"}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Main Content */}
                <div className="flex-1 p-8 bg-white">
                    {/* Professional Summary */}
                    {profile.professionalSummary && (
                        <div className="mb-8">
                            <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-800">
                                PROFESSIONAL SUMMARY
                            </h2>
                            <p className="text-sm text-slate-700 leading-relaxed text-justify">
                                {profile.professionalSummary}
                            </p>
                        </div>
                    )}

                    {/* Work Experience */}
                    {profile.workExperience && profile.workExperience.length > 0 && (
                        <div className="mb-8">
                            <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-800">
                                PROFESSIONAL EXPERIENCE
                            </h2>
                            <div className="space-y-6">
                                {profile.workExperience.map((work, index) => (
                                    <div key={index} className="relative pl-6">
                                        <div className="absolute left-0 top-0 w-4 h-4 bg-slate-800 rounded-full"></div>
                                        <div className="absolute left-2 top-4 w-0.5 h-full bg-slate-300"></div>
                                        
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Briefcase className="w-4 h-4 text-slate-600" />
                                                    <h3 className="font-bold text-slate-800 text-base">
                                                        {work.position}
                                                    </h3>
                                                </div>
                                                <p className="text-slate-600 font-medium text-sm mb-1">
                                                    {work.institution}
                                                </p>
                                                {work.location && (
                                                    <p className="text-slate-500 text-xs mb-2">
                                                        {work.location}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="text-xs text-slate-500 font-medium mt-1 sm:mt-0">
                                                {work.startDate} - {work.current ? "Present" : work.endDate}
                                            </div>
                                        </div>
                                        
                                        {work.responsibilities && work.responsibilities.length > 0 && (
                                            <ul className="text-sm space-y-1 text-slate-700 leading-relaxed mt-3">
                                                {work.responsibilities
                                                    .filter((r) => r.trim())
                                                    .map((resp, idx) => (
                                                        <li key={idx} className="flex items-start gap-2">
                                                            <span className="text-slate-400 mt-1.5 w-1 h-1 bg-slate-400 rounded-full flex-shrink-0"></span>
                                                            <span>{resp}</span>
                                                        </li>
                                                    ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Education */}
                    {profile.education && profile.education.length > 0 && (
                        <div className="mb-8">
                            <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-slate-800">
                                EDUCATION
                            </h2>
                            <div className="space-y-4">
                                {profile.education.map((edu, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="w-16 text-sm font-bold text-slate-600 flex-shrink-0">
                                            {edu.graduationYear}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <GraduationCap className="w-4 h-4 text-slate-600" />
                                                <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                                            </div>
                                            <p className="text-sm font-medium text-slate-700 mb-1">
                                                {edu.institution}
                                            </p>
                                            {edu.fieldOfStudy && (
                                                <p className="text-xs text-slate-500 mb-1">
                                                    {edu.fieldOfStudy}
                                                </p>
                                            )}
                                            {edu.honors && (
                                                <p className="text-xs text-slate-600 italic">
                                                    <span className="font-medium">Honors:</span> {edu.honors}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Bottom Section - Two Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Medical Licenses */}
                        {profile.licenses && profile.licenses.length > 0 && (
                            <div>
                                <h2 className="text-lg font-bold text-slate-800 mb-3 pb-1 border-b border-slate-400">
                                    LICENSES & CERTIFICATIONS
                                </h2>
                                <div className="space-y-3">
                                    {profile.licenses.map((license, index) => (
                                        <div key={index} className="flex items-start gap-2">
                                            <Award className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                                            <div className="text-sm">
                                                <div className="font-medium text-slate-700 mb-1">
                                                    {license.licenseName}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    {license.issuingState && `${license.issuingState} • `}
                                                    {license.status}
                                                </div>
                                                {license.licenseNumber && (
                                                    <div className="text-xs text-slate-400">
                                                        #{license.licenseNumber}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Professional Memberships */}
                        {profile.professionalMemberships && profile.professionalMemberships.length > 0 && (
                            <div>
                                <h2 className="text-lg font-bold text-slate-800 mb-3 pb-1 border-b border-slate-400">
                                    PROFESSIONAL MEMBERSHIPS
                                </h2>
                                <div className="space-y-3">
                                    {profile.professionalMemberships.map((membership, index) => (
                                        <div key={index} className="flex items-start gap-2">
                                            <Users className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm text-slate-700 leading-relaxed">
                                                {membership}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
