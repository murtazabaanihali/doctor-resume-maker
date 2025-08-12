import type { DoctorProfile } from "@/types/doctor"
import { Mail, Phone, MapPin, Calendar, Award, GraduationCap, BookOpen, Globe, User, Microscope, Users } from "lucide-react"

interface AcademicResearchProps {
  profile: DoctorProfile
}

export function AcademicResearchTemplate({ profile }: AcademicResearchProps) {
  return (
    <div className="max-w-[210mm] mx-auto bg-white shadow-lg print:shadow-none min-h-[297mm] print:min-h-0">
      {/* Header Section */}
      <div className="border-b-4 border-indigo-600 bg-gradient-to-r from-indigo-50 to-blue-50 p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Dr. {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-xl text-indigo-600 mb-4 capitalize font-semibold">
              {profile.specialization?.replace("-", " ")} • Academic Medicine & Research
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>{profile.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span>{profile.city}, {profile.state}</span>
              </div>
            </div>
          </div>
          <div className="w-24 h-24 ml-6 bg-indigo-100 rounded-full flex items-center justify-center text-xl font-bold text-indigo-600 overflow-hidden border-4 border-indigo-200 shadow-lg">
            {profile.profileImage ? (
              <img
                src={profile.profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-10 h-10" />
            )}
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Research Profile */}
        {profile.professionalSummary && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-indigo-200 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Research Profile & Academic Focus
            </h2>
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
              <p className="text-gray-700 leading-relaxed text-justify italic">
                {profile.professionalSummary}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Academic Background */}
            {profile.education.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-indigo-200 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-indigo-600" />
                  Academic Background & Credentials
                </h2>
                <div className="space-y-6">
                  {profile.education.map((edu) => (
                    <div key={edu.id} className="relative pl-6 border-l-4 border-indigo-200">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-600 rounded-full"></div>
                      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800 mb-1">{edu.degree}</h3>
                            <p className="text-indigo-600 font-semibold text-base mb-1">{edu.institution}</p>
                            <p className="text-gray-600 text-sm">{edu.fieldOfStudy}</p>
                            {edu.honors && (
                              <div className="mt-3 bg-indigo-50 border border-indigo-200 p-3 rounded-lg">
                                <p className="text-sm text-indigo-800">
                                  <span className="font-semibold">Academic Honors:</span> {edu.honors}
                                </p>
                              </div>
                            )}
                          </div>
                          <div className="text-sm text-gray-500 font-semibold bg-gray-50 px-3 py-1 rounded-full mt-2 sm:mt-0">
                            {edu.graduationYear}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Academic & Clinical Appointments */}
            {profile.workExperience.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-indigo-200 flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  Academic & Clinical Appointments
                </h2>
                <div className="space-y-6">
                  {profile.workExperience.map((work) => (
                    <div key={work.id} className="relative pl-6 border-l-4 border-indigo-200">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-600 rounded-full"></div>
                      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800 mb-1">{work.position}</h3>
                            <p className="text-indigo-600 font-semibold text-base mb-1">{work.institution}</p>
                            <p className="text-sm text-gray-600">{work.location}</p>
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full mt-2 sm:mt-0">
                            <Calendar className="w-4 h-4" />
                            <span className="font-medium whitespace-nowrap">
                              {work.startDate} - {work.current ? "Present" : work.endDate}
                            </span>
                          </div>
                        </div>
                        {work.responsibilities.length > 0 && (
                          <div className="mt-4 bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">
                              Key Research & Academic Responsibilities
                            </h4>
                            <ul className="text-sm text-gray-700 space-y-2">
                              {work.responsibilities
                                .filter((r) => r.trim())
                                .map((resp, index) => (
                                  <li key={index} className="flex items-start gap-3">
                                    <Microscope className="w-3 h-3 text-indigo-500 mt-1 flex-shrink-0" />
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

            {/* Research Interests & Specializations - Moved here */}
            {(profile.clinicalSkills.length > 0 || profile.technicalSkills.length > 0) && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-indigo-200 flex items-center gap-2">
                  <Microscope className="w-5 h-5 text-indigo-600" />
                  Research Interests & Specializations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profile.clinicalSkills.length > 0 && (
                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 rounded-lg p-5">
                      <h3 className="font-bold text-indigo-700 mb-4 text-base">
                        Clinical Research Focus
                      </h3>
                      <div className="space-y-2">
                        {profile.clinicalSkills.map((skill, index) => (
                          <div key={index} className="bg-white border border-indigo-200 text-sm text-gray-700 p-3 rounded-lg shadow-sm">
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {profile.technicalSkills.length > 0 && (
                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 rounded-lg p-5">
                      <h3 className="font-bold text-indigo-700 mb-4 text-base">
                        Technical Expertise
                      </h3>
                      <div className="space-y-2">
                        {profile.technicalSkills.map((skill, index) => (
                          <div key={index} className="bg-white border border-indigo-200 text-sm text-gray-700 p-3 rounded-lg shadow-sm">
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Academic Sidebar - Now cleaner */}
          <div className="space-y-6">
            {/* Languages */}
            {profile.languages.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-indigo-600" />
                  Languages
                </h3>
                <div className="space-y-3">
                  {profile.languages.map((lang, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium text-sm">{lang.language}</span>
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-xs font-medium">
                        {lang.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Professional Societies */}
            {profile.professionalMemberships.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-600" />
                  Professional Societies
                </h3>
                <div className="space-y-2">
                  {profile.professionalMemberships.map((membership, index) => (
                    <div key={index} className="bg-indigo-50 border border-indigo-200 text-xs text-gray-700 p-2 rounded-lg leading-relaxed">
                      {membership}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Medical Licensure */}
            {profile.licenses.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Medical Licensure</h3>
                <div className="space-y-3">
                  {profile.licenses.map((license) => (
                    <div key={license.id} className="bg-gray-50 border-l-4 border-indigo-500 p-3 rounded-r-lg">
                      <div className="font-semibold text-gray-800 text-sm">{license.licenseName}</div>
                      <div className="text-gray-600 text-xs">{license.issuingState}</div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded text-xs font-medium">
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
          </div>
        </div>
      </div>
    </div>
  )
}
