import type { DoctorProfile } from "@/types/doctor"
import { Mail, Phone, MapPin, Calendar, Award, GraduationCap, User, Stethoscope, Globe, Users, Shield } from "lucide-react"

interface MedicalModernProps {
  profile: DoctorProfile
}

export function MedicalModernTemplate({ profile }: MedicalModernProps) {
  return (
    <div className="max-w-[210mm] mx-auto bg-white min-h-[297mm] print:min-h-0 print:shadow-none shadow-lg">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white px-8 py-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-sm"></div>
        <div className="relative flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2 tracking-tight">
              Dr. {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-xl text-blue-100 mb-4 capitalize font-medium">
              {profile.specialization?.replace("-", " ")} Physician
              {profile.yearsOfExperience && (
                <span className="ml-2 text-blue-200">• {profile.yearsOfExperience} Years Experience</span>
              )}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="break-all">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{profile.phone}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>{profile.city}, {profile.state}</span>
              </div>
            </div>
          </div>
          <div className="w-28 h-28 ml-8 bg-white/20 rounded-2xl flex items-center justify-center text-2xl font-bold overflow-hidden border-4 border-white/30 shadow-xl backdrop-blur-sm">
            {profile.profileImage ? (
              <img
                src={profile.profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <User className="w-14 h-14 text-white" />
            )}
          </div>
        </div>
      </div>

      <div className="px-8 py-8">
        {/* Professional Summary */}
        {profile.professionalSummary && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-3 border-b-2 border-blue-200 flex items-center gap-2">
              <Stethoscope className="w-6 h-6 text-blue-600" />
              Professional Summary
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 rounded-r-xl shadow-sm">
              <p className="text-gray-700 leading-relaxed text-justify text-base">
                {profile.professionalSummary}
              </p>
            </div>
          </div>
        )}

        {/* Work Experience */}
        {profile.workExperience.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-blue-200 flex items-center gap-2">
              <Award className="w-6 h-6 text-blue-600" />
              Professional Experience
            </h2>
            <div className="space-y-8">
              {profile.workExperience.map((work, index) => (
                <div key={work.id} className="relative pl-8 border-l-4 border-blue-200">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  {index < profile.workExperience.length - 1 && (
                    <div className="absolute left-1 top-6 w-0.5 h-full bg-blue-200"></div>
                  )}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{work.position}</h3>
                        <p className="text-blue-600 font-semibold text-lg mb-1">{work.institution}</p>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {work.location}
                        </p>
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1 mt-2 sm:mt-0 bg-gray-50 px-3 py-2 rounded-lg">
                        <Calendar className="w-4 h-4" />
                        <span className="whitespace-nowrap font-medium">
                          {work.startDate} - {work.current ? "Present" : work.endDate}
                        </span>
                      </div>
                    </div>
                    {work.responsibilities.length > 0 && (
                      <div className="mt-4 bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">
                          Key Responsibilities & Achievements
                        </h4>
                        <ul className="text-sm text-gray-700 space-y-2">
                          {work.responsibilities
                            .filter((r) => r.trim())
                            .map((resp, index) => (
                              <li key={index} className="flex items-start gap-3">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                                <span className="leading-relaxed">{resp}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {profile.education.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-blue-200 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-blue-600" />
              Education & Training
            </h2>
            <div className="space-y-6">
              {profile.education.map((edu) => (
                <div key={edu.id} className="relative pl-8 border-l-4 border-blue-200">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <GraduationCap className="w-3 h-3 text-white" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{edu.degree}</h3>
                        <p className="text-blue-600 font-semibold text-lg mb-1">{edu.institution}</p>
                        <p className="text-sm text-gray-600 mb-2">{edu.fieldOfStudy}</p>
                        {edu.honors && (
                          <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mt-3">
                            <p className="text-sm text-blue-800">
                              <span className="font-semibold">Academic Honors:</span> {edu.honors}
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 font-bold bg-gray-100 px-4 py-2 rounded-lg mt-2 sm:mt-0">
                        {edu.graduationYear}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Core Competencies - Enhanced Layout */}
        {(profile.clinicalSkills.length > 0 || profile.technicalSkills.length > 0) && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-blue-200">
              Core Competencies & Expertise
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Clinical Skills */}
              {profile.clinicalSkills.length > 0 && (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-blue-700 mb-4 flex items-center gap-2">
                    <Stethoscope className="w-5 h-5" />
                    Clinical Skills
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {profile.clinicalSkills.map((skill, index) => (
                      <div key={index} className="bg-white border border-blue-200 p-3 rounded-lg shadow-sm">
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                          <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                          <span className="font-medium">{skill}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Skills */}
              {profile.technicalSkills.length > 0 && (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-blue-700 mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Technical Skills
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {profile.technicalSkills.map((skill, index) => (
                      <div key={index} className="bg-white border border-blue-200 p-3 rounded-lg shadow-sm">
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                          <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                          <span className="font-medium">{skill}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Section - Enhanced Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Medical Licenses */}
          {profile.licenses.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Medical Licenses
              </h3>
              <div className="space-y-4">
                {profile.licenses.map((license) => (
                  <div key={license.id} className="bg-gray-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <div className="font-semibold text-gray-800 text-sm">{license.licenseName}</div>
                    <div className="text-gray-600 text-sm">{license.issuingState}</div>
                    <div className="flex justify-between items-center mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        license.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {license.status}
                      </span>
                      {license.licenseNumber && (
                        <span className="text-gray-500 text-xs">#{license.licenseNumber}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {profile.languages.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                Languages
              </h3>
              <div className="space-y-3">
                {profile.languages.map((lang, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium text-sm">{lang.language}</span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                        {lang.proficiency}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Professional Memberships */}
          {profile.professionalMemberships.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Professional Memberships
              </h3>
              <div className="space-y-3">
                {profile.professionalMemberships.map((membership, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg">
                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="leading-relaxed font-medium">{membership}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
