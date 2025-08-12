"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ProfileManager } from "@/components/profile-manager"
import { useProfile } from "@/contexts/profile-context"
import { User, GraduationCap, Briefcase, Award, FileText, Globe, Plus, X, Save, Sparkles, Loader2 } from "lucide-react"
import type { Education, WorkExperience, License, Language } from "@/types/doctor"

export function DoctorProfileForm() {
  const { currentProfile, updateProfile, saveProfile, enableAutoSave, setEnableAutoSave, isLoading } = useProfile()

  const [newSkill, setNewSkill] = useState("")
  const [newTechSkill, setNewTechSkill] = useState("")
  const [newMembership, setNewMembership] = useState("")
  const [newLanguage, setNewLanguage] = useState("")
  const [newLanguageProficiency, setNewLanguageProficiency] = useState("")
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState("personal")
  const [isGeneratingAI, setIsGeneratingAI] = useState<string | null>(null)
  const [completedTabs, setCompletedTabs] = useState<Set<string>>(new Set())
  const router = useRouter()

  useEffect(() => {
    const completed = new Set<string>()

    // Check personal tab completion
    if (currentProfile.firstName && currentProfile.lastName && currentProfile.email && currentProfile.phone) {
      completed.add("personal")
    }

    // Check education tab completion
    if (currentProfile.education.length > 0) {
      completed.add("education")
    }

    // Check experience tab completion (optional for beginners)
    if (currentProfile.workExperience.length > 0) {
      completed.add("experience")
    }

    setCompletedTabs(completed)
  }, [currentProfile])

  // Update last saved time when profile changes
  useEffect(() => {
    if (!isLoading && enableAutoSave) {
      setLastSaved(new Date())
    }
  }, [currentProfile, isLoading, enableAutoSave])

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const blobUrl = URL.createObjectURL(file)
    updateProfile({ profileImage: blobUrl })
  }

  const generateAIContent = async (field: string, context?: string) => {
    setIsGeneratingAI(field)
    try {
      const response = await fetch("/api/generate-ai-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, profile: currentProfile, context }),
      })

      const result = await response.json()
      if (result.content) {
        if (field === "professionalSummary") {
          updateProfile({ professionalSummary: result.content })
        } else if (field === "workResponsibilities" && context) {
          const workIndex = Number.parseInt(context)
          const updatedExperience = [...currentProfile.workExperience]
          updatedExperience[workIndex] = {
            ...updatedExperience[workIndex],
            responsibilities: result.content.split("\n").filter((r: string) => r.trim()),
          }
          updateProfile({ workExperience: updatedExperience })
        }
      }
    } catch (error) {
      console.error("AI generation error:", error)
    } finally {
      setIsGeneratingAI(null)
    }
  }

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      fieldOfStudy: "",
      graduationYear: new Date().getFullYear(),
      gpa: "",
      honors: "",
    }
    updateProfile({ education: [...currentProfile.education, newEducation] })
  }

  const updateEducation = (id: string, field: keyof Education, value: any) => {
    const updatedEducation = currentProfile.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu))
    updateProfile({ education: updatedEducation })
  }

  const removeEducation = (id: string) => {
    const updatedEducation = currentProfile.education.filter((edu) => edu.id !== id)
    updateProfile({ education: updatedEducation })
  }

  const addWorkExperience = () => {
    const newWork: WorkExperience = {
      id: Date.now().toString(),
      position: "",
      institution: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      responsibilities: [],
      achievements: []
    }
    updateProfile({ workExperience: [...currentProfile.workExperience, newWork] })
  }

  const updateWorkExperience = (id: string, field: keyof WorkExperience, value: any) => {
    const updatedWork = currentProfile.workExperience.map((work) =>
      work.id === id ? { ...work, [field]: value } : work,
    )
    updateProfile({ workExperience: updatedWork })
  }

  const removeWorkExperience = (id: string) => {
    const updatedWork = currentProfile.workExperience.filter((work) => work.id !== id)
    updateProfile({ workExperience: updatedWork })
  }

  const addLicense = () => {
    const newLicense: License = {
      id: Date.now().toString(),
      licenseName: "",
      licenseNumber: "",
      issuingState: "",
      status: "Active",
      issueDate: "",
      expirationDate: "",
    }
    updateProfile({ licenses: [...currentProfile.licenses, newLicense] })
  }

  const updateLicense = (id: string, field: keyof License, value: any) => {
    const updatedLicenses = currentProfile.licenses.map((license) =>
      license.id === id ? { ...license, [field]: value } : license,
    )
    updateProfile({ licenses: updatedLicenses })
  }

  const removeLicense = (id: string) => {
    const updatedLicenses = currentProfile.licenses.filter((license) => license.id !== id)
    updateProfile({ licenses: updatedLicenses })
  }

  const addSkill = (type: "clinical" | "technical") => {
    const skillValue = type === "clinical" ? newSkill : newTechSkill
    if (!skillValue.trim()) return

    if (type === "clinical") {
      updateProfile({ clinicalSkills: [...currentProfile.clinicalSkills, skillValue.trim()] })
      setNewSkill("")
    } else {
      updateProfile({ technicalSkills: [...currentProfile.technicalSkills, skillValue.trim()] })
      setNewTechSkill("")
    }
  }

  const removeSkill = (skill: string, type: "clinical" | "technical") => {
    if (type === "clinical") {
      updateProfile({ clinicalSkills: currentProfile.clinicalSkills.filter((s) => s !== skill) })
    } else {
      updateProfile({ technicalSkills: currentProfile.technicalSkills.filter((s) => s !== skill) })
    }
  }

  const addMembership = () => {
    if (!newMembership.trim()) return
    updateProfile({ professionalMemberships: [...currentProfile.professionalMemberships, newMembership.trim()] })
    setNewMembership("")
  }

  const removeMembership = (membership: string) => {
    updateProfile({
      professionalMemberships: currentProfile.professionalMemberships.filter((m) => m !== membership),
    })
  }

  const addLanguage = () => {
    if (!newLanguage.trim() || !newLanguageProficiency.trim()) return
    const newLang: Language = {
      language: newLanguage.trim(),
      proficiency: newLanguageProficiency.trim() as any,
    }
    updateProfile({ languages: [...currentProfile.languages, newLang] })
    setNewLanguage("")
    setNewLanguageProficiency("")
  }

  const removeLanguage = (index: number) => {
    const updatedLanguages = currentProfile.languages.filter((_, i) => i !== index)
    updateProfile({ languages: updatedLanguages })
  }

  const handleManualSave = async () => {
    setIsSaving(true)
    try {
      await saveProfile()
      setLastSaved(new Date())
    } catch (error) {
      console.error("Save error:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const canContinueToPreview = () => {
    return (
      currentProfile.firstName &&
      currentProfile.lastName &&
      currentProfile.email &&
      currentProfile.phone &&
      (currentProfile.education.length > 0 || currentProfile.workExperience.length > 0)
    )
  }

  const handleContinueToPreview = () => {
    if (canContinueToPreview()) {
      router.push("/preview")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Profile Manager Sidebar */}
        <div className="lg:col-span-1">
          <ProfileManager />

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Progress</CardTitle>
              <CardDescription>Complete your profile step by step</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div
                  className={`flex items-center gap-2 text-sm ${completedTabs.has("personal") ? "text-green-600" : "text-gray-500"}`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${completedTabs.has("personal") ? "bg-green-500" : "bg-gray-300"}`}
                  />
                  Personal Info {completedTabs.has("personal") && "✓"}
                </div>
                <div
                  className={`flex items-center gap-2 text-sm ${completedTabs.has("education") ? "text-green-600" : "text-gray-500"}`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${completedTabs.has("education") ? "bg-green-500" : "bg-gray-300"}`}
                  />
                  Education {completedTabs.has("education") && "✓"}
                </div>
                <div
                  className={`flex items-center gap-2 text-sm ${completedTabs.has("experience") ? "text-green-600" : "text-gray-500"}`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${completedTabs.has("experience") ? "bg-green-500" : "bg-gray-300"}`}
                  />
                  Experience {completedTabs.has("experience") && "✓"}{" "}
                  <span className="text-xs text-gray-400">(Optional)</span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <h4 className="text-sm font-medium text-blue-900 mb-2">💡 Tips for Beginners</h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Start with Personal Info and Education</li>
                  <li>• Use AI assistance for writing help</li>
                  <li>• Experience is optional for fresh graduates</li>
                  <li>• Add internships and clinical rotations</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Form */}
        <div className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-6">
              <TabsTrigger value="personal" className="flex items-center gap-1 md:gap-2 text-xs md:text-sm">
                <User className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Personal</span>
                <span className="sm:hidden">Info</span>
              </TabsTrigger>
              <TabsTrigger value="education" className="flex items-center gap-1 md:gap-2 text-xs md:text-sm">
                <GraduationCap className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Education</span>
                <span className="sm:hidden">Edu</span>
              </TabsTrigger>
              <TabsTrigger value="experience" className="flex items-center gap-1 md:gap-2 text-xs md:text-sm">
                <Briefcase className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Experience</span>
                <span className="sm:hidden">Exp</span>
              </TabsTrigger>
              <TabsTrigger value="credentials" className="flex items-center gap-1 md:gap-2 text-xs md:text-sm">
                <Award className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Credentials</span>
                <span className="sm:hidden">Cred</span>
              </TabsTrigger>
              <TabsTrigger value="skills" className="flex items-center gap-1 md:gap-2 text-xs md:text-sm">
                <FileText className="w-3 h-3 md:w-4 md:h-4" />
                Skills
              </TabsTrigger>
              <TabsTrigger value="additional" className="flex items-center gap-1 md:gap-2 text-xs md:text-sm">
                <Globe className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Additional</span>
                <span className="sm:hidden">More</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Enter your basic contact information and professional summary</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={currentProfile.firstName}
                        onChange={(e) => updateProfile({ firstName: e.target.value })}
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={currentProfile.lastName}
                        onChange={(e) => updateProfile({ lastName: e.target.value })}
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={currentProfile.email}
                        onChange={(e) => updateProfile({ email: e.target.value })}
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        value={currentProfile.phone}
                        onChange={(e) => updateProfile({ phone: e.target.value })}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={currentProfile.address}
                      onChange={(e) => updateProfile({ address: e.target.value })}
                      placeholder="Street address"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={currentProfile.city}
                        onChange={(e) => updateProfile({ city: e.target.value })}
                        placeholder="City"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={currentProfile.state}
                        onChange={(e) => updateProfile({ state: e.target.value })}
                        placeholder="State"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input
                        id="zipCode"
                        value={currentProfile.zipCode}
                        onChange={(e) => updateProfile({ zipCode: e.target.value })}
                        placeholder="12345"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="specialization">Medical Specialization</Label>
                      <Select
                        value={currentProfile.specialization}
                        onValueChange={(value) => updateProfile({ specialization: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your specialization" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general-medicine">General Medicine</SelectItem>
                          <SelectItem value="mbbs-graduate">MBBS Graduate</SelectItem>
                          <SelectItem value="intern">Medical Intern</SelectItem>
                          <SelectItem value="resident">Medical Resident</SelectItem>
                          <SelectItem value="family-medicine">Family Medicine</SelectItem>
                          <SelectItem value="internal-medicine">Internal Medicine</SelectItem>
                          <SelectItem value="pediatrics">Pediatrics</SelectItem>
                          <SelectItem value="cardiology">Cardiology</SelectItem>
                          <SelectItem value="dermatology">Dermatology</SelectItem>
                          <SelectItem value="emergency-medicine">Emergency Medicine</SelectItem>
                          <SelectItem value="surgery">Surgery</SelectItem>
                          <SelectItem value="psychiatry">Psychiatry</SelectItem>
                          <SelectItem value="radiology">Radiology</SelectItem>
                          <SelectItem value="anesthesiology">Anesthesiology</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="experience">Years of Experience</Label>
                      <Input
                        id="experience"
                        type="number"
                        min="0"
                        value={currentProfile.yearsOfExperience}
                        onChange={(e) => updateProfile({ yearsOfExperience: Number.parseInt(e.target.value) || 0 })}
                        placeholder="0 (for fresh graduates)"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="profileImage">Profile Image</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => document.getElementById("profileImage")?.click()}
                        className="flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Upload Image
                      </Button>
                    </div>
                    <div className="flex items-center gap-4">
                      {currentProfile.profileImage && (
                        <img
                          src={currentProfile.profileImage || "/placeholder.svg"}
                          alt="Profile"
                          className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                        />
                      )}
                      <div className="flex-1">
                        <Input
                          id="profileImage"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="summary">Professional Summary</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => generateAIContent("professionalSummary")}
                        disabled={isGeneratingAI === "professionalSummary"}
                        className="flex items-center gap-2"
                      >
                        {isGeneratingAI === "professionalSummary" ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Sparkles className="w-4 h-4" />
                        )}
                        AI Generate
                      </Button>
                    </div>
                    <Textarea
                      id="summary"
                      value={currentProfile.professionalSummary}
                      onChange={(e) => updateProfile({ professionalSummary: e.target.value })}
                      placeholder="Write a compelling professional summary highlighting your expertise, experience, and career goals. For fresh graduates, focus on your education, clinical rotations, and career aspirations..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base font-semibold">Languages</Label>
                    <p className="text-sm text-gray-600 mb-2">Add languages you can speak and your proficiency level</p>
                    <div className="flex gap-2 mt-2">
                      <Input
                        value={newLanguage}
                        onChange={(e) => setNewLanguage(e.target.value)}
                        placeholder="English, Spanish, Hindi, etc."
                        className="flex-1"
                      />
                      <Select value={newLanguageProficiency} onValueChange={setNewLanguageProficiency}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Proficiency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Native">Native</SelectItem>
                          <SelectItem value="Fluent">Fluent</SelectItem>
                          <SelectItem value="Conversational">Conversational</SelectItem>
                          <SelectItem value="Basic">Basic</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button onClick={addLanguage} size="sm">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {currentProfile.languages.map((lang, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          {lang.language} ({lang.proficiency})
                          <X className="w-3 h-3 cursor-pointer" onClick={() => removeLanguage(index)} />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="education" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Education</CardTitle>
                  <CardDescription>
                    Add your medical education, including MBBS, residency, and fellowship information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentProfile.education.map((edu) => (
                    <Card key={edu.id} className="p-4">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-semibold">Education Entry</h4>
                        <Button variant="ghost" size="sm" onClick={() => removeEducation(edu.id)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Institution</Label>
                          <Input
                            value={edu.institution}
                            onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                            placeholder="Medical College/University"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Degree</Label>
                          <Select
                            value={edu.degree}
                            onValueChange={(value) => updateEducation(edu.id, "degree", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select degree" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="MBBS">MBBS</SelectItem>
                              <SelectItem value="MD">MD</SelectItem>
                              <SelectItem value="DO">DO</SelectItem>
                              <SelectItem value="MS">MS</SelectItem>
                              <SelectItem value="DNB">DNB</SelectItem>
                              <SelectItem value="DM">DM</SelectItem>
                              <SelectItem value="MCh">MCh</SelectItem>
                              <SelectItem value="PhD">PhD</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Field of Study</Label>
                          <Input
                            value={edu.fieldOfStudy}
                            onChange={(e) => updateEducation(edu.id, "fieldOfStudy", e.target.value)}
                            placeholder="Medicine, Surgery, Pediatrics, etc."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Graduation Year</Label>
                          <Input
                            type="number"
                            value={edu.graduationYear}
                            onChange={(e) => updateEducation(edu.id, "graduationYear", Number.parseInt(e.target.value))}
                            placeholder="2024"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Percentage/CGPA (Optional)</Label>
                          <Input
                            value={edu.gpa || ""}
                            onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                            placeholder="85% or 8.5 CGPA"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Honors/Achievements (Optional)</Label>
                          <Input
                            value={edu.honors || ""}
                            onChange={(e) => updateEducation(edu.id, "honors", e.target.value)}
                            placeholder="First Class, Gold Medal, etc."
                          />
                        </div>
                      </div>
                    </Card>
                  ))}
                  <Button onClick={addEducation} variant="outline" className="w-full bg-transparent">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Education
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="experience" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Work Experience</CardTitle>
                  <CardDescription>
                    Add your medical practice experience, internships, clinical rotations, and positions. This is
                    optional for fresh graduates.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentProfile.workExperience.map((work, index) => (
                    <Card key={work.id} className="p-4">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-semibold">Work Experience</h4>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => generateAIContent("workResponsibilities", index.toString())}
                            disabled={isGeneratingAI === "workResponsibilities"}
                            className="flex items-center gap-1"
                          >
                            {isGeneratingAI === "workResponsibilities" ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Sparkles className="w-3 h-3" />
                            )}
                            AI
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => removeWorkExperience(work.id)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                          <Label>Position/Title</Label>
                          <Input
                            value={work.position}
                            onChange={(e) => updateWorkExperience(work.id, "position", e.target.value)}
                            placeholder="Medical Intern, Resident, House Officer, etc."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Institution/Hospital</Label>
                          <Input
                            value={work.institution}
                            onChange={(e) => updateWorkExperience(work.id, "institution", e.target.value)}
                            placeholder="Hospital/Clinic Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Location</Label>
                          <Input
                            value={work.location}
                            onChange={(e) => updateWorkExperience(work.id, "location", e.target.value)}
                            placeholder="City, State"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Start Date</Label>
                          <Input
                            type="date"
                            value={work.startDate}
                            onChange={(e) => updateWorkExperience(work.id, "startDate", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>End Date</Label>
                          <Input
                            type="date"
                            value={work.endDate}
                            onChange={(e) => updateWorkExperience(work.id, "endDate", e.target.value)}
                            disabled={work.current}
                          />
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={`current-${work.id}`}
                            checked={work.current}
                            onChange={(e) => updateWorkExperience(work.id, "current", e.target.checked)}
                          />
                          <Label htmlFor={`current-${work.id}`}>Current Position</Label>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Key Responsibilities & Achievements</Label>
                        <Textarea
                          value={work.responsibilities?.join("\n") || ""}
                          onChange={(e) =>
                            updateWorkExperience(
                              work.id,
                              "responsibilities",
                              e.target.value?.split("\n"),
                            )
                          }
                          placeholder="• Assisted in patient care and treatment&#10;• Participated in clinical rounds&#10;• Maintained patient records&#10;• Collaborated with medical team"
                          rows={4}
                        />
                      </div>
                    </Card>
                  ))}
                  <Button onClick={addWorkExperience} variant="outline" className="w-full bg-transparent">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Work Experience
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="credentials" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Medical Licenses & Certifications</CardTitle>
                  <CardDescription>
                    Add your medical licenses, board certifications, and other credentials (Optional for fresh
                    graduates)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentProfile.licenses.map((license) => (
                    <Card key={license.id} className="p-4">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-semibold">Medical License</h4>
                        <Button variant="ghost" size="sm" onClick={() => removeLicense(license.id)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>License Name</Label>
                          <Input
                            value={license.licenseName}
                            onChange={(e) => updateLicense(license.id, "licenseName", e.target.value)}
                            placeholder="Medical License, Registration Certificate, etc."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>License Number</Label>
                          <Input
                            value={license.licenseNumber}
                            onChange={(e) => updateLicense(license.id, "licenseNumber", e.target.value)}
                            placeholder="License number"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Issuing State/Authority</Label>
                          <Input
                            value={license.issuingState}
                            onChange={(e) => updateLicense(license.id, "issuingState", e.target.value)}
                            placeholder="State Medical Council, etc."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Status</Label>
                          <Select
                            value={license.status}
                            onValueChange={(value: "Active" | "Expired" | "Pending") =>
                              updateLicense(license.id, "status", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Expired">Expired</SelectItem>
                              <SelectItem value="Pending">Pending</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Issue Date</Label>
                          <Input
                            type="date"
                            value={license.issueDate}
                            onChange={(e) => updateLicense(license.id, "issueDate", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Expiration Date</Label>
                          <Input
                            type="date"
                            value={license.expirationDate}
                            onChange={(e) => updateLicense(license.id, "expirationDate", e.target.value)}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}
                  <Button onClick={addLicense} variant="outline" className="w-full bg-transparent">
                    <Plus className="w-4 h-4 mr-2" />
                    Add License
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="skills" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Skills & Competencies</CardTitle>
                  <CardDescription>Add your clinical skills, technical proficiencies, and languages</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-base font-semibold">Clinical Skills</Label>
                      <p className="text-sm text-gray-600 mb-2">
                        Add skills from your clinical rotations, internships, or practice
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Input
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          placeholder="Patient Assessment, IV Insertion, etc."
                          onKeyPress={(e) => e.key === "Enter" && addSkill("clinical")}
                        />
                        <Button onClick={() => addSkill("clinical")} size="sm">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {currentProfile.clinicalSkills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                            {skill}
                            <X className="w-3 h-3 cursor-pointer" onClick={() => removeSkill(skill, "clinical")} />
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-base font-semibold">Technical Skills</Label>
                      <p className="text-sm text-gray-600 mb-2">
                        Include software, equipment, or technical competencies
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Input
                          value={newTechSkill}
                          onChange={(e) => setNewTechSkill(e.target.value)}
                          placeholder="EMR Systems, Microsoft Office, etc."
                          onKeyPress={(e) => e.key === "Enter" && addSkill("technical")}
                        />
                        <Button onClick={() => addSkill("technical")} size="sm">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {currentProfile.technicalSkills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                            {skill}
                            <X className="w-3 h-3 cursor-pointer" onClick={() => removeSkill(skill, "technical")} />
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="additional" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Professional Memberships</CardTitle>
                  <CardDescription>Add your professional medical associations and memberships</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={newMembership}
                      onChange={(e) => setNewMembership(e.target.value)}
                      placeholder="Indian Medical Association, Student Medical Association, etc."
                      onKeyPress={(e) => e.key === "Enter" && addMembership()}
                    />
                    <Button onClick={addMembership} size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentProfile.professionalMemberships.map((membership) => (
                      <Badge key={membership} variant="secondary" className="flex items-center gap-1">
                        {membership}
                        <X className="w-3 h-3 cursor-pointer" onClick={() => removeMembership(membership)} />
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="mt-8 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={handleManualSave}
                disabled={isSaving}
                className="flex items-center gap-2 bg-transparent"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "Saving..." : "Save Draft"}
              </Button>

              {canContinueToPreview() && (
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700" onClick={handleContinueToPreview}>
                  Preview Resume →
                </Button>
              )}
            </div>

            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Profile Completion</span>
                <span className="font-medium">{Math.round((completedTabs.size / 3) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(completedTabs.size / 3) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
