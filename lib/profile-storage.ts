import type { DoctorProfile } from "@/types/doctor"

const STORAGE_KEY = "doctor-profiles"
const CURRENT_PROFILE_KEY = "current-profile-id"

export interface SavedProfile {
  id: string
  name: string
  profile: DoctorProfile
  createdAt: string
  updatedAt: string
}

export class ProfileStorage {
  static getAllProfiles(): SavedProfile[] {
    if (typeof window === "undefined") return []

    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Error loading profiles:", error)
      return []
    }
  }

  static saveProfile(profile: DoctorProfile, name?: string): string {
    if (typeof window === "undefined") return ""

    const profiles = this.getAllProfiles()
    const profileName = name || `${profile.firstName} ${profile.lastName}`.trim() || "Untitled Profile"

    // Check if updating existing profile
    const currentId = this.getCurrentProfileId()
    const existingIndex = profiles.findIndex((p) => p.id === currentId)

    if (existingIndex >= 0) {
      // Update existing profile
      profiles[existingIndex] = {
        ...profiles[existingIndex],
        name: profileName,
        profile,
        updatedAt: new Date().toISOString(),
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles))
      return profiles[existingIndex].id
    } else {
      // Create new profile
      const newProfile: SavedProfile = {
        id: Date.now().toString(),
        name: profileName,
        profile,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      profiles.push(newProfile)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles))
      this.setCurrentProfileId(newProfile.id)
      return newProfile.id
    }
  }

  static loadProfile(id: string): DoctorProfile | null {
    if (typeof window === "undefined") return null

    const profiles = this.getAllProfiles()
    const profile = profiles.find((p) => p.id === id)

    if (profile) {
      this.setCurrentProfileId(id)
      return profile.profile
    }

    return null
  }

  static deleteProfile(id: string): boolean {
    if (typeof window === "undefined") return false

    const profiles = this.getAllProfiles()
    const filteredProfiles = profiles.filter((p) => p.id !== id)

    if (filteredProfiles.length !== profiles.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredProfiles))

      // Clear current profile if it was deleted
      if (this.getCurrentProfileId() === id) {
        this.clearCurrentProfileId()
      }

      return true
    }

    return false
  }

  static getCurrentProfileId(): string | null {
    if (typeof window === "undefined") return null
    return localStorage.getItem(CURRENT_PROFILE_KEY)
  }

  static setCurrentProfileId(id: string): void {
    if (typeof window === "undefined") return
    localStorage.setItem(CURRENT_PROFILE_KEY, id)
  }

  static clearCurrentProfileId(): void {
    if (typeof window === "undefined") return
    localStorage.removeItem(CURRENT_PROFILE_KEY)
  }

  static getCurrentProfile(): DoctorProfile | null {
    const currentId = this.getCurrentProfileId()
    return currentId ? this.loadProfile(currentId) : null
  }

  static createEmptyProfile(): DoctorProfile {
    return {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      professionalSummary: "",
      specialization: "",
      yearsOfExperience: 0,
      education: [],
      workExperience: [],
      licenses: [],
      certifications: [],
      clinicalSkills: [],
      technicalSkills: [],
      languages: [],
      publications: [],
      awards: [],
      volunteerWork: [],
      professionalMemberships: [],
    }
  }

  static exportProfile(id: string): string | null {
    const profiles = this.getAllProfiles()
    const profile = profiles.find((p) => p.id === id)
    return profile ? JSON.stringify(profile, null, 2) : null
  }

  static importProfile(jsonData: string): boolean {
    try {
      const importedProfile = JSON.parse(jsonData) as SavedProfile

      // Validate the structure
      if (!importedProfile.profile || !importedProfile.name) {
        throw new Error("Invalid profile format")
      }

      // Generate new ID to avoid conflicts
      const newProfile: SavedProfile = {
        ...importedProfile,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      const profiles = this.getAllProfiles()
      profiles.push(newProfile)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles))

      return true
    } catch (error) {
      console.error("Error importing profile:", error)
      return false
    }
  }
}
